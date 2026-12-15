# Redwood admissions database

Each student lead can have many enquiries. Each completed Book a Call transaction creates one enquiry, one attribution row, one requested consultation, one enquiry activity and two notification jobs. The lead's creation adds another activity. Enrollments are separate staff records. All table primary keys are database-generated UUIDs. Times use `timestamptz` and the student's IANA zone supplies the local context.

## Public schema

| Table | Columns and meaning |
| --- | --- |
| `leads` | `id` internal UUID, `lead_id` unique RWS-year-sequence reference. Identity uses `first_name`, `last_name`, normalized `email`, residence `country` and `country_iso`, `phone_country_iso`, `country_code`, `phone_number` and `phone_e164`. Background uses `employment_status`, `professional_background`, `work_experience` and `timezone`. Sales uses `lead_status`, `lead_priority`, `interest_level`, `assigned_to`, `contact_attempts`, `last_contacted_at`, `next_follow_up_at`, `sales_notes`, `lost_reason`, `submission_count`, `is_duplicate` and `is_spam`. History includes `created_at`, `updated_at` and `converted_at`. |
| `enquiries` | `id`, `lead_id` → leads.id, unique `submission_id`, `submission_digest`, `form_type`, `program_interest`, `learning_objective`, `start_timeline`, `preferred_contact_time`, `timezone`, `payment_preference`, `requested_guide`, `contact_snapshot`, `needs_review` and `created_at`. The snapshot preserves the submitted contact and background values. Consent uses `contact_consent`, `contact_consent_at`, `contact_consent_text`, `marketing_consent`, `marketing_consent_at`, `marketing_consent_text` and `privacy_policy_version`. A declined marketing choice has a null opt-in time. |
| `lead_attribution` | `id`, unique `enquiry_id` → enquiries.id, `lead_source`, `traffic_medium`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `landing_page`, `submission_page`, `referrer`, `cta_location`, `form_type`, `device_type`, `first_touch_source`, `last_touch_source`, `analytics_consent`, `ad_consent`, `gclid`, `fbclid`, `created_at`. |
| `lead_activities` | `id`, `lead_id`, optional matching `enquiry_id`, `activity_type`, `activity_description`, `previous_status`, `new_status`, `performed_by`, `created_at`, `next_follow_up_at`. Staff can record calls, WhatsApp, emails, scheduling, consultations, payment requests, enrollment and notes. |
| `consultations` | `id`, `lead_id`, unique matching `enquiry_id`, `assigned_to`, `scheduled_at`, `timezone`, `meeting_platform`, `meeting_link`, `consultation_status`, `meeting_notes`, `created_at`, `updated_at`. Requested is the initial state. Scheduled, Completed and Rescheduled require an appointment time. Cancelled and No Show record other outcomes. |
| `enrollments` | `id`, `lead_id`, `program_name`, `quoted_amount`, `discount_amount`, `final_amount`, `currency`, `payment_status`, `enrollment_status`, `enrolled_at`, `created_at`, `updated_at`. Amounts are nullable decimal(12,2) with a three-letter currency. Payment states are Not Initiated, Pending, Partially Paid, Paid, Refunded and Failed. Store only the agreed amounts and statuses. |
| `notification_logs` | `id`, `enquiry_id`, `notification_type`, `recipient_type`, `delivery_status`, `provider_message_id`, `retry_count`, `last_error`, `created_at`, `first_attempt_at`, `next_attempt_at`, `lease_id` and `sent_at`. Unique per enquiry and notification type. The log stores a generic error category. |

All child `lead_id` columns point to the UUID `leads.id`. Use the text reference `leads.lead_id` for human lookup. Sequence gaps are normal. The year is UTC. Lead identity is an exact normalized email and E.164 pair. Numbers are validated for format and country, with no verification claim.

## Write and access rules

- The Next.js route validates the origin, JSON size, exact fields, phone, dropdown values, consent and timezone. [Form options](lib/data/admissions.ts) map stable values to public labels. Match any expanded program, contact-time or payment values with a forward SQL migration.
- `redwood_rate_limit` uses `redwood_private.rate_windows` with an HMAC of the hosting provider's client address. Up to 12 validated attempts per ten-minute window share each bucket. Old windows clear on subsequent use after an hour. Local or unidentified requests share a fallback bucket. The raw address stays out of PostgreSQL.
- `redwood_submit` takes a per-submission transaction lock, compares a digest of normalized input, then locks the email and phone in a fixed order. Reusing a key with the same answers returns the original acknowledgement. A different payload under that key returns a conflict. A fresh key with an exact contact pair increments the count and preserves lead fields. A partial match gets a separate flagged lead and enquiry. Staff review the conflict before merging or correcting anything.
- The browser stores only a pending random submission ID for retry and, with permission, limited visit data in session storage. Attribution accepts selected campaign fields, hostname-only referrers and allowlisted site paths. Device type approximates viewport size. Ad click IDs need separate cookie permission. The marketing checkbox is independent. Unknown means the source could not be established or optional measurement was off.
- RLS is on for every public table. Browser roles have no table grants or RPC privileges. The service role executes the four scoped functions with fixed search paths. `redwood_claim_mail` leases jobs with row locks and `SKIP LOCKED`. `redwood_finish_mail` checks the lease before acknowledgement. Only a successful student send adds an Email Sent activity.
- Project administrators manage records through the dashboard. `redwood_private.staff` stores a trusted `auth.users` UUID, role and active flag. Administrator, Sales Manager and Sales Executive are reserved assignments. An assignment alone grants no API access. Use a trusted administrator to enter these records. Existing Supabase sign-ins receive no new privileges.

## Pipeline and reporting

Default status is New, priority Medium and interest Unassessed. Available statuses include Contact Attempted, Connected, Qualified, Follow-up Required, Consultation Scheduled, Consultation Completed, Payment Pending, Enrolled, Not Interested, Lost, Invalid and Spam. Priority can be High, Medium or Low. Interest can also be Hot, Warm or Cold. The first transition to Enrolled sets conversion time.

Use the SQL Editor with administrator access to query the following security-invoker views in `redwood_private`.

- `all_leads`, `new_leads`, `todays_leads`, `upcoming_follow_ups`, `overdue_follow_ups`, `consultation_requests`, `enrolled_students`
- `leads_by_country`, `leads_by_program`, `leads_by_marketing_source`, `monthly_lead_count`, `conversion_rate_by_source`

Day and month boundaries use UTC. Program and marketing summaries count distinct leads per group. A person can appear in several groups. Conversion uses the first enquiry's first-touch source, with its lead source as fallback.

## Record management

1. Verify the requester's identity through the school's existing process. Resolve the lead UUID using the reference and contact details. Check any duplicate flags. Use the related enquiry UUIDs to include consent, consultations and notification history.
2. For corrections, have an administrator update the lead in Table Editor. Verify the normalized pair and country details together. Record the reason using Internal Note. Review any historical snapshots that also require correction. Keep the original consent record where appropriate.
3. For export, use Table Editor filters or a restricted SQL query per table. Review the result for unrelated records, third-party information and internal notes before exporting and securely sharing the approved fields.
4. For withdrawal, stop promotional use, document the withdrawal and update any separate mailing system. Review previous marketing choices before any use. This integration sends only transactional notifications.
5. For an approved deletion, review retention obligations, open consultations, enrollment records, pending messages, provider records and any legacy SQLite copies. Stop pending sends for that person and wait for active leases to resolve. In one administrator transaction, target the verified UUID and delete its notification logs, attribution rows, activities, consultations, enrollments where permitted, enquiries and finally the lead. Check the affected counts before committing. Roll back on a mismatch. Foreign keys block orphaned records.
6. Retention review is disabled until an administrator sets `redwood_private.retention.review_after_days` to the school's chosen positive day count. Query `redwood_private.retention_review` to review older leads. It excludes leads with follow-ups, enrollments or open consultations. Check recent activity and all holds manually. The view never deletes records.
