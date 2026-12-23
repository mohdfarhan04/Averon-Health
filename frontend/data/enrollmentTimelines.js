// Each illustrative case spans 30 business days. The chart and detail card
// use the same events so changing the selection keeps both views in sync.
export const lanes = ['Signal', 'Decision', 'Task', 'Interaction'];

function event(day, type, time, title, source, note) {
  return { day, type, time, title, source, note };
}

export const timelines = [
  {
    name: 'Commercial enrollment',
    goal: 'Add Dr. Raman to the Aetna network in Texas.',
    steps: [
      event(1, 'Signal', '8:45 am', 'New provider on the roster', 'Practice roster', 'The practice adds Dr. Raman to its Austin office and requests Aetna enrollment.'),
      event(2, 'Decision', '9:15 am', 'Group affiliation needed', 'Group contract', 'The practice already participates. The specialist checks which records link Dr. Raman to the group.'),
      event(3, 'Task', '2:10 pm', 'Profile checked', 'CAQH', 'Averon compares the license, practice address and coverage dates with the roster.'),
      event(4, 'Signal', '9:40 am', 'Address mismatch', 'Provider profile', 'The office suite on the profile differs from the address on the roster.'),
      event(5, 'Interaction', '11:20 am', 'Address confirmed', 'Practice manager', 'The manager confirms the new suite number and shares the updated location record.'),
      event(7, 'Task', '10:05 am', 'Application submitted', 'Payer portal', 'The specialist submits the corrected file and saves the tracking number.'),
      event(9, 'Signal', '1:30 pm', 'Receipt confirmed', 'Aetna', 'The payer acknowledges the application and assigns it to a reviewer.'),
      event(11, 'Decision', '9:00 am', 'Follow-up scheduled', 'Case review', 'The file is under review. Averon sets a reminder to check progress next week.'),
      event(16, 'Interaction', '2:45 pm', 'Reviewer contacted', 'Payer call', 'The reviewer asks for a current copy of the liability certificate.'),
      event(17, 'Task', '3:10 pm', 'Certificate attached', 'Document file', 'The specialist sends the current certificate under the original tracking number.'),
      event(20, 'Signal', '9:25 am', 'File complete', 'Payer portal', 'Aetna marks the supporting records complete and sends the file for a decision.'),
      event(25, 'Interaction', '11:10 am', 'Status confirmed', 'Payer call', 'Averon confirms the review date and updates the practice manager.'),
      event(28, 'Signal', '3:20 pm', 'Approval received', 'Aetna', 'The approval letter lists Dr. Raman at the Austin location with a confirmed start date.'),
      event(30, 'Task', '9:30 am', 'Billing team notified', 'Client portal', 'Averon records the effective date and shares the approval letter with the practice.'),
    ],
  },
  {
    name: 'Medicare enrollment',
    goal: 'Connect Dr. Lee to a new group practice in Medicare.',
    steps: [
      event(1, 'Signal', '9:10 am', 'New group assignment', 'Practice roster', 'Dr. Lee is joining a second practice and needs a Medicare enrollment update.'),
      event(2, 'Task', '1:15 pm', 'Records compared', 'PECOS', 'The specialist compares the individual and group records with the new practice details.'),
      event(4, 'Decision', '10:35 am', 'Reassignment selected', 'Enrollment review', 'The existing provider record is active. The specialist prepares a reassignment to the new group.'),
      event(5, 'Interaction', '2:05 pm', 'Office details requested', 'Practice manager', 'Averon asks the manager to confirm the service location and start date.'),
      event(7, 'Signal', '8:55 am', 'Location verified', 'Practice reply', 'The manager confirms the location and supplies the group identifier.'),
      event(9, 'Task', '11:20 am', 'Draft prepared', 'PECOS', 'The specialist enters the group information and checks the draft against the roster.'),
      event(11, 'Interaction', '3:30 pm', 'Signature requested', 'Provider email', 'Dr. Lee receives the application for review and signature.'),
      event(13, 'Signal', '9:40 am', 'Signature received', 'PECOS', 'Dr. Lee signs the application. The case is ready for submission.'),
      event(14, 'Task', '1:25 pm', 'Tracking ID saved', 'PECOS', 'Averon records the submission receipt in the practice file.'),
      event(19, 'Interaction', '10:10 am', 'Review status checked', 'Contractor call', 'The contractor confirms the file is under review with no outstanding requests.'),
      event(23, 'Decision', '4:00 pm', 'Next check scheduled', 'Case review', 'The specialist schedules another status check and updates the group.'),
      event(28, 'Signal', '11:35 am', 'Reassignment approved', 'Contractor notice', 'The confirmation identifies the new group and the effective date.'),
      event(30, 'Task', '2:15 pm', 'Group record updated', 'Client portal', 'The specialist files the notice and passes the confirmed date to billing.'),
    ],
  },
  {
    name: 'Medicaid enrollment',
    goal: 'Enroll a pediatric clinicâ€™s new provider with Texas Medicaid.',
    steps: [
      event(1, 'Signal', '8:30 am', 'Enrollment requested', 'Clinic roster', 'The clinic requests enrollment for a pediatrician at its Dallas office.'),
      event(2, 'Decision', '10:15 am', 'Location review needed', 'Clinic profile', 'The roster lists two offices. The specialist checks which site the provider will use.'),
      event(4, 'Interaction', '1:20 pm', 'Site confirmed', 'Clinic manager', 'The manager confirms the Dallas office and supplies the current practice details.'),
      event(5, 'Task', '3:45 pm', 'Credentials reviewed', 'Provider file', 'Averon checks the license, identifier and specialty against the application.'),
      event(7, 'Signal', '9:20 am', 'Missing attachment', 'Document checklist', 'The copy of the providerâ€™s license is incomplete.'),
      event(8, 'Interaction', '10:10 am', 'New copy requested', 'Secure message', 'The specialist sends the clinic a request for the missing page.'),
      event(10, 'Task', '1:55 pm', 'File submitted', 'State portal', 'Averon attaches the replacement copy and records the submission number.'),
      event(13, 'Signal', '11:40 am', 'Application in review', 'State portal', 'The state acknowledges the application and assigns a case number.'),
      event(17, 'Interaction', '9:15 am', 'Office hours confirmed', 'Reviewer call', 'The reviewer asks about clinic hours. The specialist confirms the details with the office.'),
      event(18, 'Task', '2:50 pm', 'Response filed', 'State portal', 'The specialist adds the clinicâ€™s schedule to the open case.'),
      event(24, 'Decision', '10:30 am', 'Ready for final review', 'Case review', 'All requested items are on file. Averon checks the expected decision date.'),
      event(28, 'Signal', '3:05 pm', 'Enrollment approved', 'State notice', 'The approval lists the pediatrician and the Dallas service location.'),
      event(30, 'Task', '9:45 am', 'Clinic notified', 'Client portal', 'The clinic receives the approval, provider identifier and effective date.'),
    ],
  },
  {
    name: 'Revalidation',
    goal: 'Renew Dr. Patelâ€™s payer record before the deadline.',
    steps: [
      event(1, 'Signal', '8:15 am', 'Renewal notice received', 'Payer inbox', 'The payer requests an updated provider file. Averon records the due date.'),
      event(2, 'Decision', '9:30 am', 'Coverage review needed', 'Renewal checklist', 'The insurance certificate on file expires during the review period.'),
      event(3, 'Task', '1:10 pm', 'Records compared', 'Provider file', 'The specialist checks the remaining dates and flags the certificate for replacement.'),
      event(4, 'Signal', '3:10 pm', 'License verified', 'Licensing board', 'The providerâ€™s license is current. Only the new proof of coverage is outstanding.'),
      event(5, 'Interaction', '10:25 am', 'Certificate requested', 'Practice manager', 'Averon asks the practice for the new liability insurance certificate.'),
      event(7, 'Signal', '10:30 am', 'New certificate received', 'Secure upload', 'The updated certificate covers the renewal period and lists the correct practice.'),
      event(8, 'Task', '11:55 am', 'Renewal prepared', 'Provider profile', 'The specialist updates coverage dates and attaches the new certificate.'),
      event(10, 'Interaction', '2:30 pm', 'Provider signs off', 'Provider reply', 'Dr. Patel reviews the updated records and confirms the practice details.'),
      event(11, 'Task', '9:10 am', 'Renewal submitted', 'Payer portal', 'The specialist submits the renewal and saves the receipt.'),
      event(16, 'Signal', '3:20 pm', 'Review underway', 'Payer portal', 'The payer confirms receipt and starts checking the updated file.'),
      event(18, 'Decision', '9:50 am', 'Follow-up date set', 'Case review', 'Averon schedules a check before the existing record expires.'),
      event(23, 'Interaction', '1:30 pm', 'Status checked', 'Payer call', 'The payer confirms the supporting documents are complete.'),
      event(28, 'Signal', '4:20 pm', 'Renewal confirmed', 'Payer notice', 'The payer confirms continued participation without a gap in coverage.'),
      event(30, 'Task', '8:50 am', 'Next reminder set', 'Client portal', 'Averon saves the confirmation and updates the practiceâ€™s renewal calendar.'),
    ],
  },
];
