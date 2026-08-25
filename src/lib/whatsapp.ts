export function appointmentWhatsAppUrl({
  patientName,
  phone,
  test,
  date,
  time,
}: {
  patientName: string;
  phone: string;
  test: string;
  date: string;
  time: string;
}) {
  const message = `Hello Ragini Diagnostics,\n\nI would like to book a ${test || "blood test"}.\n\nName: ${patientName}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}`;
  return `https://wa.me/918001234567?text=${encodeURIComponent(message)}`;
}
