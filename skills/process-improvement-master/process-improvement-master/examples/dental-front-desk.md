# Worked example: dental practice front desk and claims

A fictional practice. All numbers are invented for teaching.

## 1. Problem

"Over the last 8 weeks, 39% of insurance claims needed a correction before payment,
against a standard of 10%. Callers wait an average of 9 minutes at peak. Patients need
a correct estimate before treatment and an answered phone within 2 minutes."

No cause is named. Two customers: the patient and the payer.

## 2. Route

Handoffs bounce (service rework) and a queue forms at uneven demand. Load
`service-excellence.md` and the queueing section of `industrial-engineering.md`.
Size: an A3 owned by the office manager. Not a 4-month project.

## 3. Current state

Followed 1 real claim backward from payment to the first phone call.

| Handoff | First-pass acceptance | Top reason for bounce |
|---|---|---|
| Scheduling → insurance verification | 82% | Plan ID missing or outdated |
| Verification → treatment estimate | 90% | Benefit limits not recorded |
| Clinical notes → coding | 94% | Tooth number or surface missing |
| Coding → claim submission | 88% | Attachment missing |

`pi_calc.py rty --yields 0.82,0.90,0.94,0.88` → **61%** clean. That matches the 39%
correction rate. The weakest handoff is the first.

Phones at peak: 14 calls an hour, 10 minutes each (6 an hour per person), 3 people.
`pi_calc.py queue --arrival-rate 14 --service-rate 6 --servers 3` → utilization 78%,
61% of callers wait, average wait **9.2 minutes**.

Takt for check-in: 480 minutes ÷ 64 patients = 7.5 minutes per patient.

## 4. Diagnosis

A 2-week tally at verification, with reason codes, gave a Pareto: 58% of bounces were
"plan ID missing or outdated". Stratified by booking channel: phone bookings 27%
missing, online bookings 4%. The online form requires the field. The phone script does not.
Verified: 1 scheduler used a required-field script for 3 days; her misses fell to 3%.

Root cause: the phone booking process lets an appointment be saved without a current plan ID.
Not "staff forget". The process permits it.

Phone calls ran long because staff looked up benefits during the call to fix the same gap.

## 5. Recommendation

1. **Mistake-proof**: make plan ID and subscriber date of birth required to save a
   booking, with a "no insurance" option. (Prevention.)
2. **Standard work**: a 1-page phone script with the 5 fields in order.
3. **Level the load**: move verification to 2 days before the visit, in 2 fixed blocks
   a day, off the phones.
4. **Visual control**: a daily board of tomorrow's patients, green when verified.

Expected: first handoff from 82% to 95%; rolled yield from 61% to about 71%. Call
length from 10 to 8 minutes.

## 6. Test

Pilot for 2 weeks. Prediction written first. Pass lines: first-handoff acceptance at
or above 93%; average peak wait under 3 minutes.

At 8 minutes a call (7.5 an hour): `pi_calc.py queue --arrival-rate 14 --service-rate 7.5 --servers 3`
→ average wait **2.7 minutes**, with no added staff.

## 7. Control

| Controlled item | Limit | Measure | Frequency | Who | Reaction |
|---|---|---|---|---|---|
| Bookings saved without plan ID | 0 | System report | Daily | Office manager | Fix same day; ask why the field was bypassed |
| First-pass acceptance at verification | p chart limits | Tally | Weekly | Insurance lead | On a signal: review that week's bounces |
| Peak call wait | 3 min | Phone system | Weekly XmR | Office manager | On a signal: check staffing and script use |

Owner: office manager. Review: 30, 60, 90 days.

## Notes

- No patient names or IDs appear in any improvement record; counts and codes only.
- Verification is required work. It was not removed; it was moved and made reliable.
- The second-weakest handoff (coding → submission, 88%) is the next A3.
