-- Run only against disposable PostgreSQL after both migrations.
-- All rows roll back. PostgreSQL sequences can still advance.
begin;
do $$
declare
  table_name text;
  visitor text;
  key1 uuid := gen_random_uuid();
  key2 uuid := gen_random_uuid();
  person uuid;
  sample jsonb := jsonb_build_object(
    'first_name','Renée','last_name','Test','email',gen_random_uuid()::text || '@example.invalid',
    'country','India','country_iso','IN','phone_country_iso','CA','country_code','+1',
    'phone_number','4165550123','phone_e164','+14165550123',
    'employment_status','student','professional_background','education','work_experience','none',
    'timezone','America/Toronto','program_interest','help_me_choose','learning_objective','switch',
    'start_timeline','now','preferred_contact_time','morning','contact_consent',true,
    'marketing_consent',false,'privacy_policy_version','test','contact_consent_text','test',
    'marketing_consent_text','test','requested_guide',false);
begin
  if current_setting('redwood.local_test',true) is distinct from 'on' then
    raise exception 'Use a local test connection with redwood.local_test enabled';
  end if;
  foreach visitor in array array['anon','authenticated'] loop
    foreach table_name in array array['leads','enquiries','lead_attribution','lead_activities','consultations','enrollments','notification_logs'] loop
      if has_table_privilege(visitor,'public.'||table_name,'SELECT,INSERT,UPDATE,DELETE')
        or not (select relrowsecurity from pg_class where oid=('public.'||table_name)::regclass) then
        raise exception 'Check permissions for % on %',visitor,table_name;
      end if;
    end loop;
    if has_function_privilege(visitor,'public.redwood_submit(uuid,jsonb,jsonb)','EXECUTE')
        or has_schema_privilege(visitor,'redwood_private','USAGE') then
      raise exception 'Unexpected privileged access for %',visitor;
    end if;
  end loop;
  if public.redwood_submit(key1,sample,'{}') <> 'received' then raise exception 'Submission failed'; end if;
  select lead_id into strict person from public.enquiries where submission_id=key1;
  update public.leads set sales_notes='protected',lead_status='Qualified' where id=person;
  perform public.redwood_submit(key1,sample,'{}');
  sample := sample || '{"first_name":"Changed","marketing_consent":true}';
  if public.redwood_submit(key1,sample,'{}') <> 'conflict' then raise exception 'Key reused for different data'; end if;
  perform public.redwood_submit(key2,sample,'{}');
  if not exists (select from public.leads where id=person and first_name='Renée' and
      lead_status='Qualified' and sales_notes='protected' and submission_count=2)
    or (select count(*) from public.enquiries where lead_id=person) <> 2
    or (select count(*) from public.enquiries where lead_id=person and marketing_consent_at is not null) <> 1
    or (select count(*) from public.consultations where lead_id=person and consultation_status='Requested') <> 2
    or (select count(*) from public.lead_activities where lead_id=person and activity_type='Enquiry Received') <> 2
    or (select count(*) from public.notification_logs n join public.enquiries e on n.enquiry_id=e.id where e.lead_id=person) <> 4
    then raise exception 'History, idempotency or consent regression'; end if;
  sample := sample || jsonb_build_object('email',gen_random_uuid()::text || '@example.invalid');
  key2 := gen_random_uuid();
  perform public.redwood_submit(key2,sample,'{}');
  if not exists (select from public.enquiries where submission_id=key2 and needs_review and lead_id<>person)
    then raise exception 'Partial match must stay separate'; end if;
end $$;
rollback;
