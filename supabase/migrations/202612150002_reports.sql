begin;

create view redwood_private.all_leads with (security_invoker=true) as select * from public.leads;
create view redwood_private.new_leads with (security_invoker=true) as
  select * from public.leads where lead_status='New';
create view redwood_private.todays_leads with (security_invoker=true) as
  select * from public.leads where (created_at at time zone 'UTC')::date=(now() at time zone 'UTC')::date;
create view redwood_private.upcoming_follow_ups with (security_invoker=true) as
  select * from public.leads where next_follow_up_at>=now();
create view redwood_private.overdue_follow_ups with (security_invoker=true) as
  select * from public.leads where next_follow_up_at<now();
create view redwood_private.consultation_requests with (security_invoker=true) as
  select c.*, l.lead_id as reference, e.preferred_contact_time, e.program_interest, e.needs_review
  from public.consultations c join public.leads l on l.id=c.lead_id join public.enquiries e on e.id=c.enquiry_id
  where c.consultation_status='Requested';
create view redwood_private.enrolled_students with (security_invoker=true) as
  select l.lead_id as reference, e.* from public.leads l join public.enrollments e on e.lead_id=l.id
  where e.enrollment_status='Enrolled';
create view redwood_private.leads_by_country with (security_invoker=true) as
  select country_iso,country,count(*) as leads from public.leads group by country_iso,country;
create view redwood_private.leads_by_program with (security_invoker=true) as
  select program_interest,count(distinct lead_id) as leads from public.enquiries group by program_interest;
create view redwood_private.leads_by_marketing_source with (security_invoker=true) as
  select a.lead_source,count(distinct e.lead_id) as leads from public.lead_attribution a
  join public.enquiries e on e.id=a.enquiry_id group by a.lead_source;
create view redwood_private.monthly_lead_count with (security_invoker=true) as
  select date_trunc('month',created_at at time zone 'UTC')::date as month,count(*) as leads from public.leads group by 1;
create view redwood_private.conversion_rate_by_source with (security_invoker=true) as
  with acquisition as (
    select distinct on (e.lead_id) e.lead_id,coalesce(a.first_touch_source,a.lead_source) as source
    from public.enquiries e join public.lead_attribution a on a.enquiry_id=e.id
    order by e.lead_id,e.created_at,e.id
  )
  select source,count(*) as leads,count(l.converted_at) as converted,
    round(100.0 * count(l.converted_at)/count(*),2) as conversion_percent
  from acquisition a join public.leads l on l.id=a.lead_id group by source;
create view redwood_private.retention_review with (security_invoker=true) as
  select l.id,l.lead_id,l.updated_at from public.leads l cross join redwood_private.retention r
  where l.updated_at < now() - make_interval(days => r.review_after_days)
    and r.review_after_days is not null and l.next_follow_up_at is null
    and not exists(select from public.enrollments e where e.lead_id=l.id)
    and not exists(select from public.consultations c where c.lead_id=l.id and c.consultation_status in ('Requested','Scheduled','Rescheduled'));
revoke all on all tables in schema redwood_private from public,anon,authenticated,service_role;

commit;
