import { CalendarDays, CheckCircle2, Clock3, Home, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui";
import AdminAppointments from "@/components/AdminAppointments";

export const dynamic = "force-dynamic";
export default async function Dashboard() {
  const appointmentsQuery = prisma.appointment.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  type Appointment = Awaited<typeof appointmentsQuery>[number];
  const appointments = await appointmentsQuery.catch(() => [] as Appointment[]);
  const today = new Date().toISOString().slice(0, 10);
  const stats = [
    {
      label: "Today's appointments",
      value: appointments.filter(
        (item: Appointment) =>
          item.appointmentDate.toISOString().slice(0, 10) === today,
      ).length,
      icon: CalendarDays,
    },
    {
      label: "Pending appointments",
      value: appointments.filter((item: Appointment) => item.status === "Pending")
        .length,
      icon: Clock3,
    },
    {
      label: "Completed tests",
      value: appointments.filter(
        (item: Appointment) => item.status === "Completed",
      ).length,
      icon: CheckCircle2,
    },
    {
      label: "Home collection",
      value: appointments.filter((item: Appointment) => item.homeCollection).length,
      icon: Home,
    },
  ];
  const initial = appointments.map((item: Appointment) => ({
    ...item,
    appointmentDate: item.appointmentDate.toISOString(),
    serviceSlug: item.serviceSlug,
    packageSlug: item.packageSlug,
  }));
  return (
    <main className="min-h-screen bg-[#f8fbff] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-extrabold text-blue-600">
              Ragini Diagnostics
            </div>
            <h1 className="mt-2 text-3xl font-extrabold">
              Operations dashboard
            </h1>
          </div>
          <a
            href="/"
            className="text-sm font-bold text-slate-500 hover:text-blue-600"
          >
            Back to website
          </a>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }: (typeof stats)[number]) => (
            <div key={label} className="rounded-3xl bg-white p-6 shadow-sm">
              <Icon size={20} className="text-teal-500" />
              <div className="mt-6 text-3xl font-extrabold">{value}</div>
              <div className="mt-1 text-xs font-semibold text-slate-500">
                {label}
              </div>
            </div>
          ))}
        </div>
        <section className="mt-9 rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold">Recent appointments</h2>
            <label className="flex items-center gap-2 rounded-xl bg-[#f8fbff] px-3 py-2 text-sm text-slate-500">
              <Search size={16} />
              <span className="text-xs">Use patient search below</span>
            </label>
          </div>
          <AdminAppointments initial={initial} />
        </section>
      </div>
    </main>
  );
}
