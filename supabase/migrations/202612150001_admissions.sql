begin;

-- A collision fails the transaction instead of adopting an unrelated table.
create schema redwood_private;
revoke all on schema redwood_private from public, anon, authenticated, service_role;
create sequence redwood_private.lead_numbers;

create table redwood_private.staff (
  id uuid primary key references auth.users(id),
  role text not null check (role in ('Administrator','Sales Manager','Sales Executive')),
  active boolean not null default true
);

create table redwood_private.retention (
  singleton boolean primary key default true check (singleton),
  review_after_days integer check (review_after_days > 0)
);
insert into redwood_private.retention default values;

create table redwood_private.rate_windows (
  bucket text primary key,
  starts_at timestamptz not null,
  attempts integer not null
);
create index rate_expiry on redwood_private.rate_windows (starts_at);

create function redwood_private.next_reference() returns text
language sql volatile set search_path = '' as $$
  select 'RWS-' || to_char(now() at time zone 'UTC','YYYY') || '-' || lpad(n, greatest(6,length(n)), '0')
  from (select nextval('redwood_private.lead_numbers')::text as n) numbers
$$;

create function redwood_private.valid_zone(zone text) returns boolean
language sql stable set search_path = '' as $$
  select exists(select 1 from pg_catalog.pg_timezone_names where name = zone)
$$;

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  lead_id text not null unique default redwood_private.next_reference(),
  first_name text not null check (length(btrim(first_name)) between 1 and 100),
  last_name text not null check (length(btrim(last_name)) between 1 and 100),
  email text not null check (email = lower(btrim(email)) and length(email) between 3 and 254 and position('@' in email)>1),
  country text not null check (country <> ''),
  country_iso text not null check (country_iso ~ '^[A-Z]{2}$'),
  phone_country_iso text not null check (phone_country_iso ~ '^[A-Z]{2}$'),
  country_code text not null check (country_code ~ '^\+[1-9][0-9]{0,2}$'),
  phone_number text not null check (phone_number ~ '^[0-9]{3,14}$'),
  phone_e164 text not null check (phone_e164 = country_code || phone_number and length(phone_e164)<=16),
  employment_status text not null check (employment_status <> ''),
  professional_background text not null check (professional_background <> ''),
  work_experience text not null check (work_experience <> ''),
  timezone text not null check (redwood_private.valid_zone(timezone)),
  lead_status text not null default 'New' check (lead_status in
    ('New','Contact Attempted','Connected','Qualified','Follow-up Required','Consultation Scheduled',
     'Consultation Completed','Payment Pending','Enrolled','Not Interested','Lost','Invalid','Spam')),
  lead_priority text not null default 'Medium' check (lead_priority in ('High','Medium','Low')),
  interest_level text not null default 'Unassessed' check (interest_level in ('Hot','Warm','Cold','Unassessed')),
  assigned_to uuid references redwood_private.staff(id),
  contact_attempts integer not null default 0 check (contact_attempts >= 0),
  last_contacted_at timestamptz,
  next_follow_up_at timestamptz,
  sales_notes text,
  lost_reason text,
  submission_count integer not null default 1 check (submission_count > 0),
  is_duplicate boolean not null default false,
  is_spam boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  converted_at timestamptz,
  unique (email, phone_e164)
);
create index leads_phone on public.leads (phone_e164);
create index leads_pipeline on public.leads (lead_status, created_at desc);
create index leads_received on public.leads (created_at desc);
create index leads_follow_up on public.leads (next_follow_up_at) where next_follow_up_at is not null;
create index leads_owner on public.leads (assigned_to);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id),
  submission_id uuid not null unique,
  submission_digest bytea not null,
  form_type text not null default 'book_a_call',
  program_interest text not null check (program_interest in
    ('data-analytics-ai','data-science-ai','applied-ai-engineering','help_me_choose')),
  learning_objective text not null,
  start_timeline text not null,
  preferred_contact_time text not null check (preferred_contact_time in ('morning','afternoon','evening')),
  timezone text not null check (redwood_private.valid_zone(timezone)),
  contact_consent boolean not null check (contact_consent),
  contact_consent_at timestamptz not null default now(),
  marketing_consent boolean not null default false,
  marketing_consent_at timestamptz,
  privacy_policy_version text not null check (privacy_policy_version <> ''),
  contact_consent_text text not null,
  marketing_consent_text text not null,
  contact_snapshot jsonb not null check (jsonb_typeof(contact_snapshot)='object'),
  needs_review boolean not null default false,
  payment_preference text check (payment_preference in ('upfront','discuss')),
  requested_guide boolean not null default false,
  created_at timestamptz not null default now(),
  check (marketing_consent = (marketing_consent_at is not null)),
  unique (id, lead_id)
);
create index enquiries_lead on public.enquiries (lead_id,created_at desc);
create index enquiries_program on public.enquiries (program_interest);

create table public.lead_attribution (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null unique references public.enquiries(id),
  lead_source text not null default 'Unknown',
  traffic_medium text,
  utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text,
  landing_page text, submission_page text, referrer text, cta_location text,
  form_type text not null default 'book_a_call',
  device_type text, first_touch_source text, last_touch_source text,
  analytics_consent boolean not null default false,
  ad_consent boolean not null default false,
  gclid text, fbclid text,
  created_at timestamptz not null default now(),
  check (ad_consent or (gclid is null and fbclid is null)),
  check (not ad_consent or analytics_consent)
);
create index attribution_source on public.lead_attribution (lead_source);

create table public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id),
  enquiry_id uuid,
  activity_type text not null check (activity_type in
    ('Lead Created','Enquiry Received','Call Attempted','Call Connected','Email Sent','WhatsApp Contacted',
     'Follow-up Scheduled','Consultation Scheduled','Consultation Completed','Status Changed',
     'Payment Requested','Enrollment Completed','Internal Note')),
  activity_description text,
  previous_status text,
  new_status text,
  performed_by uuid references redwood_private.staff(id),
  created_at timestamptz not null default now(),
  next_follow_up_at timestamptz,
  foreign key (enquiry_id,lead_id) references public.enquiries(id,lead_id)
);
create index activities_history on public.lead_activities (lead_id,created_at desc);

create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id),
  enquiry_id uuid not null unique,
  assigned_to uuid references redwood_private.staff(id),
  scheduled_at timestamptz,
  timezone text not null check (redwood_private.valid_zone(timezone)),
  meeting_platform text, meeting_link text,
  consultation_status text not null default 'Requested'
    check (consultation_status in ('Requested','Scheduled','Completed','Cancelled','Rescheduled','No Show')),
  meeting_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (enquiry_id,lead_id) references public.enquiries(id,lead_id),
  check (consultation_status not in ('Scheduled','Rescheduled','Completed') or scheduled_at is not null)
);
create index consultations_lead on public.consultations (lead_id);
create index consultations_queue on public.consultations (consultation_status,scheduled_at);

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id),
  program_name text not null,
  quoted_amount numeric(12,2) check (quoted_amount >= 0),
  discount_amount numeric(12,2) check (discount_amount >= 0),
  final_amount numeric(12,2) check (final_amount >= 0),
  currency text check (currency ~ '^[A-Z]{3}$'),
  payment_status text not null default 'Not Initiated'
    check (payment_status in ('Not Initiated','Pending','Partially Paid','Paid','Refunded','Failed')),
  enrollment_status text not null default 'Pending' check (enrollment_status in ('Pending','Enrolled','Completed','Withdrawn','Cancelled')),
  enrolled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (currency is not null or coalesce(quoted_amount,discount_amount,final_amount) is null),
  check (discount_amount <= quoted_amount)
);
create index enrollments_lead on public.enrollments (lead_id);

create table public.notification_logs (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id),
  notification_type text not null check (notification_type in ('internal_sales','student_confirmation')),
  recipient_type text not null check (recipient_type in ('staff','student')),
  delivery_status text not null default 'pending' check (delivery_status in ('pending','sending','retry','sent','review')),
  provider_message_id text,
  retry_count integer not null default 0 check (retry_count>=0),
  last_error text,
  created_at timestamptz not null default now(),
  first_attempt_at timestamptz,
  next_attempt_at timestamptz not null default now(),
  lease_id uuid,
  sent_at timestamptz,
  unique(enquiry_id, notification_type)
);
create index notifications_queue on public.notification_logs (next_attempt_at)
  where delivery_status in ('pending','sending','retry');

do $$
declare t text;
begin
  foreach t in array array['leads','enquiries','lead_attribution','lead_activities','consultations','enrollments','notification_logs']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from public, anon, authenticated, service_role', t);
  end loop;
end $$;

create function redwood_private.mark_updated() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;
create trigger update_lead before update on public.leads for each row execute function redwood_private.mark_updated();
create trigger update_consultation before update on public.consultations for each row execute function redwood_private.mark_updated();
create trigger update_enrollment before update on public.enrollments for each row execute function redwood_private.mark_updated();

create function redwood_private.lead_history() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.lead_activities (lead_id,activity_type,new_status) values (new.id,'Lead Created',new.lead_status);
  else
    if old.lead_status is distinct from new.lead_status then
      insert into public.lead_activities (lead_id,activity_type,previous_status,new_status)
        values (new.id,'Status Changed',old.lead_status,new.lead_status);
      if new.lead_status='Enrolled' and new.converted_at is null then new.converted_at=now(); end if;
    end if;
    if new.next_follow_up_at is not null and old.next_follow_up_at is distinct from new.next_follow_up_at then
      insert into public.lead_activities (lead_id,activity_type,next_follow_up_at)
        values (new.id,'Follow-up Scheduled',new.next_follow_up_at);
    end if;
  end if;
  return new;
end $$;
create trigger created_lead after insert on public.leads for each row execute function redwood_private.lead_history();
create trigger changed_lead before update of lead_status,next_follow_up_at on public.leads
  for each row execute function redwood_private.lead_history();

-- Only keyed hashes enter this short-lived store. No visitor IP is written.
create function public.redwood_rate_limit(bucket_key text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare hits integer;
begin
  if bucket_key !~ '^[a-f0-9]{64}$' then return false; end if;
  delete from redwood_private.rate_windows where starts_at < now() - interval '1 hour';
  insert into redwood_private.rate_windows as w (bucket, starts_at, attempts)
    values (bucket_key, now(), 1)
    on conflict (bucket) do update set
      attempts = case when w.starts_at <= now()-interval '10 minutes' then 1 else w.attempts+1 end,
      starts_at = case when w.starts_at <= now()-interval '10 minutes' then now() else w.starts_at end
    returning attempts into hits;
  return hits <= 12;
end $$;

create function public.redwood_submit(request_id uuid, details jsonb, attribution jsonb)
returns text language plpgsql security definer set search_path = '' as $$
declare
  mail text := lower(btrim(details->>'email'));
  phone text := details->>'phone_e164';
  fingerprint bytea := sha256(convert_to((details - 'privacy_policy_version' - 'contact_consent_text' - 'marketing_consent_text')::text, 'UTF8'));
  prior bytea;
  person uuid;
  event_id uuid;
  review boolean := false;
  marketing boolean := (details->>'marketing_consent')::boolean;
  zone text := details->>'timezone';
begin
  perform pg_advisory_xact_lock(1, hashtext(request_id::text));
  select submission_digest into prior from public.enquiries where submission_id=request_id;
  if found then
    if prior = fingerprint then return 'received'; end if;
    return 'conflict';
  end if;
  if not redwood_private.valid_zone(zone) then return 'timezone'; end if;

  -- All requests acquire the identifier locks in the same order, including partial matches.
  perform pg_advisory_xact_lock(2, hashtext(mail));
  perform pg_advisory_xact_lock(3, hashtext(phone));
  select id, is_duplicate into person, review from public.leads
    where email=mail and phone_e164=phone for update;
  if found then
    update public.leads set submission_count=submission_count+1 where id=person;
  else
    review := exists(select from public.leads where email=mail or phone_e164=phone);
    insert into public.leads (first_name,last_name,email,country,country_iso,phone_country_iso,country_code,
        phone_number,phone_e164,employment_status,professional_background,work_experience,timezone,is_duplicate)
    values (details->>'first_name',details->>'last_name',mail,details->>'country',details->>'country_iso',
        details->>'phone_country_iso',details->>'country_code',details->>'phone_number',phone,
        details->>'employment_status',details->>'professional_background',details->>'work_experience',zone,review)
    returning id into person;
  end if;

  insert into public.enquiries (lead_id,submission_id,submission_digest,program_interest,learning_objective,start_timeline,
      preferred_contact_time,timezone,contact_consent,marketing_consent,marketing_consent_at,privacy_policy_version,
      contact_consent_text,marketing_consent_text,contact_snapshot,needs_review,payment_preference,requested_guide)
  values (person,request_id,fingerprint,details->>'program_interest',details->>'learning_objective',details->>'start_timeline',
      details->>'preferred_contact_time',zone,(details->>'contact_consent')::boolean,marketing,case when marketing then now() end,
      details->>'privacy_policy_version',details->>'contact_consent_text',details->>'marketing_consent_text',
      jsonb_build_object('first_name',details->>'first_name','last_name',details->>'last_name','email',mail,
        'country',details->>'country','country_iso',details->>'country_iso','phone_country_iso',details->>'phone_country_iso',
        'country_code',details->>'country_code','phone_number',details->>'phone_number','phone_e164',phone,
        'employment_status',details->>'employment_status','professional_background',details->>'professional_background',
        'work_experience',details->>'work_experience'),review,details->>'payment_preference',(details->>'requested_guide')::boolean)
  returning id into event_id;

  insert into public.lead_attribution (enquiry_id,lead_source,traffic_medium,utm_source,utm_medium,utm_campaign,
      utm_content,utm_term,landing_page,submission_page,referrer,cta_location,device_type,first_touch_source,
      last_touch_source,analytics_consent,ad_consent,gclid,fbclid)
  values (event_id,coalesce(attribution->>'lead_source','Unknown'),attribution->>'traffic_medium',attribution->>'utm_source',
      attribution->>'utm_medium',attribution->>'utm_campaign',attribution->>'utm_content',attribution->>'utm_term',
      attribution->>'landing_page',attribution->>'submission_page',attribution->>'referrer',attribution->>'cta_location',
      attribution->>'device_type',attribution->>'first_touch_source',attribution->>'last_touch_source',
      coalesce((attribution->>'analytics_consent')::boolean,false),coalesce((attribution->>'ad_consent')::boolean,false),
      attribution->>'gclid',attribution->>'fbclid');
  insert into public.lead_activities (lead_id,enquiry_id,activity_type) values (person,event_id,'Enquiry Received');
  insert into public.consultations (lead_id,enquiry_id,timezone) values (person,event_id,zone);
  insert into public.notification_logs (enquiry_id,notification_type,recipient_type)
    values (event_id,'internal_sales','staff'),(event_id,'student_confirmation','student');
  return 'received';
end $$;

-- Keep each lease shorter than the provider's idempotency window. Ambiguous deliveries
-- leave the automatic queue before the key expires and require a provider-side check.
create function public.redwood_claim_mail() returns setof jsonb
language plpgsql security definer set search_path = '' as $$
begin
  update public.notification_logs set delivery_status='review',lease_id=null,last_error='Check provider before retry'
    where delivery_status in ('sending','retry') and next_attempt_at <= now()
    and (first_attempt_at <= now()-interval '23 hours' or retry_count >= 4);
  return query
    with due as (
      select id from public.notification_logs
      where delivery_status in ('pending','sending','retry') and next_attempt_at<=now()
        and (first_attempt_at is null or first_attempt_at>now()-interval '23 hours') and retry_count<4
      order by next_attempt_at,id limit 6 for update skip locked
    ), claimed as (
      update public.notification_logs n set delivery_status='sending',lease_id=gen_random_uuid(),
        retry_count=case when first_attempt_at is null then 0 else retry_count+1 end,
        first_attempt_at=coalesce(first_attempt_at,now()),next_attempt_at=now()+interval '5 minutes'
        from due where n.id=due.id returning n.*
    )
    select jsonb_build_object('id',c.id,'lease',c.lease_id,'type',c.notification_type,
      'reference',l.lead_id,'contact',e.contact_snapshot,'program',e.program_interest,
      'objective',e.learning_objective,'timeline',e.start_timeline,'contactTime',e.preferred_contact_time,
      'zone',e.timezone,'payment',e.payment_preference,'guide',e.requested_guide,'review',e.needs_review)
    from claimed c join public.enquiries e on e.id=c.enquiry_id join public.leads l on l.id=e.lead_id;
end $$;

create function public.redwood_finish_mail(job uuid, lease uuid, message_id text, retryable boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare sent public.notification_logs%rowtype;
begin
  update public.notification_logs set lease_id=null,
    delivery_status=case when message_id is not null then 'sent' when retryable and retry_count<4 then 'retry' else 'review' end,
    sent_at=case when message_id is not null then now() end,provider_message_id=message_id,
    next_attempt_at=now()+interval '5 minutes'*(1<<retry_count),
    last_error=case when message_id is null then 'Delivery unconfirmed' end
    where id=job and lease_id=lease and delivery_status='sending' returning * into sent;
  if found and message_id is not null and sent.recipient_type='student' then
    insert into public.lead_activities (lead_id,enquiry_id,activity_type,activity_description)
      select lead_id,id,'Email Sent','Consultation request acknowledgement' from public.enquiries where id=sent.enquiry_id;
  end if;
end $$;

revoke all on all functions in schema redwood_private from public,anon,authenticated,service_role;
revoke all on all tables in schema redwood_private from public,anon,authenticated,service_role;
revoke all on all sequences in schema redwood_private from public,anon,authenticated,service_role;
revoke all on function public.redwood_submit(uuid,jsonb,jsonb), public.redwood_rate_limit(text),
  public.redwood_claim_mail(), public.redwood_finish_mail(uuid,uuid,text,boolean) from public,anon,authenticated;
grant execute on function public.redwood_submit(uuid,jsonb,jsonb), public.redwood_rate_limit(text),
  public.redwood_claim_mail(), public.redwood_finish_mail(uuid,uuid,text,boolean) to service_role;
commit;
