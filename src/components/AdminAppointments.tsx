"use client";
import { useState } from "react";
import { Badge } from "@/components/ui";
type Appointment = {
  id: string;
  patientName: string;
  phone: string;
  appointmentDate: string;
  appointmentTime: string;
  serviceSlug: string | null;
  packageSlug: string | null;
  homeCollection: boolean;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
};
export default function AdminAppointments({
  initial,
}: {
  initial: Appointment[];
}) {
  const [rows, setRows] = useState(initial);
  const [query, setQuery] = useState("");
  const update = async (id: string, status: Appointment["status"]) => {
    const previous = rows;
    setRows((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    const response = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) setRows(previous);
  };
  const remove = async (id: string) => {
    if (!window.confirm("Delete this appointment permanently?")) return;
    const previous = rows;
    setRows((current) => current.filter((item) => item.id !== id));
    const response = await fetch(`/api/appointments/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) setRows(previous);
  };
  const filtered = rows.filter(
    (item) =>
      item.patientName.toLowerCase().includes(query.toLowerCase()) ||
      item.phone.includes(query),
  );
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[780px] text-left text-sm">
        <thead className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
          <tr>
            <th className="pb-3">Patient</th>
            <th className="pb-3">Appointment</th>
            <th className="pb-3">Service / package</th>
            <th className="pb-3">Collection</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filtered.map((item) => (
            <tr key={item.id}>
              <td className="py-4">
                <div className="font-bold">{item.patientName}</div>
                <div className="mt-1 text-xs text-slate-400">{item.phone}</div>
              </td>
              <td className="py-4 text-slate-600">
                {new Date(item.appointmentDate).toLocaleDateString("en-IN")}
                <br />
                <span className="text-xs text-slate-400">
                  {item.appointmentTime}
                </span>
              </td>
              <td className="py-4 text-slate-600">
                {item.serviceSlug ?? item.packageSlug ?? "General booking"}
              </td>
              <td className="py-4">
                <Badge tone={item.homeCollection ? "teal" : "blue"}>
                  {item.homeCollection ? "Home" : "Centre"}
                </Badge>
              </td>
              <td className="py-4">
                <Badge
                  tone={
                    item.status === "Completed"
                      ? "teal"
                      : item.status === "Cancelled"
                        ? "dark"
                        : "blue"
                  }
                >
                  {item.status}
                </Badge>
              </td>
              <td className="py-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => update(item.id, "Confirmed")}
                    className="text-xs font-bold text-blue-600"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => update(item.id, "Completed")}
                    className="text-xs font-bold text-teal-600"
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => update(item.id, "Cancelled")}
                    className="text-xs font-bold text-rose-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => remove(item.id)}
                    className="text-xs font-bold text-slate-400"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-slate-500">
          No matching appointments.
        </div>
      )}
    </div>
  );
}
