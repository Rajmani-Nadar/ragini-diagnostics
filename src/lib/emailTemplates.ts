type AppointmentEmail = {
  patientName: string;
  testName: string;
  appointmentDate: string;
  appointmentTime: string;
  homeCollection: boolean;
};
const shell = (title: string, body: string) =>
  `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#17243b"><h1 style="color:#2563EB">Ragini Diagnostics</h1><h2>${title}</h2>${body}<p>With care,<br/>The Ragini Diagnostics team</p></div>`;
export function appointmentConfirmationEmail(data: AppointmentEmail) {
  return shell(
    "Appointment request received",
    `<p>Hello ${data.patientName},</p><p>We received your request for <strong>${data.testName}</strong> on <strong>${data.appointmentDate}</strong> during <strong>${data.appointmentTime}</strong>.</p><p>${data.homeCollection ? "Our phlebotomist will visit your address after confirmation." : "Our care team will confirm your centre visit shortly."}</p>`,
  );
}
export function appointmentReminderEmail(data: AppointmentEmail) {
  return shell(
    "Appointment reminder",
    `<p>Hello ${data.patientName},</p><p>This is a reminder for your <strong>${data.testName}</strong> appointment on ${data.appointmentDate} at ${data.appointmentTime}.</p>`,
  );
}
export function reportReadyEmail(
  data: Pick<AppointmentEmail, "patientName" | "testName"> & {
    reportUrl: string;
  },
) {
  return shell(
    "Your report is ready",
    `<p>Hello ${data.patientName},</p><p>Your report for <strong>${data.testName}</strong> is ready to view.</p><p><a href="${data.reportUrl}">Open your report</a></p>`,
  );
}
