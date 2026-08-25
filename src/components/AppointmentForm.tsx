"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { services } from "@/data/services";
import { packages } from "@/data/packages";
import { theme } from "@/lib/theme";

const appointmentSchema = z
  .object({
    patientName: z.string().min(2, "Please enter your full name"),
    mobile: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    email: z.string().email("Enter a valid email address"),
    serviceSlug: z.string().optional(),
    packageSlug: z.string().optional(),
    date: z.string().min(1, "Choose an appointment date"),
    time: z.string().min(1, "Choose a time"),
    homeCollection: z.boolean(),
    address: z.string().optional(),
    notes: z.string().max(300, "Keep notes under 300 characters").optional(),
  })
  .superRefine((data, ctx) => {
    if (Boolean(data.serviceSlug) === Boolean(data.packageSlug)) {
      ctx.addIssue({
        code: "custom",
        path: [data.packageSlug ? "packageSlug" : "serviceSlug"],
        message: data.packageSlug
          ? "Choose one appointment type"
          : "Make a selection",
      });
    }
    if (data.homeCollection && !data.address?.trim())
      ctx.addIssue({
        code: "custom",
        path: ["address"],
        message: "Address is required for home collection",
      });
  });
type AppointmentValues = z.infer<typeof appointmentSchema>;

export default function AppointmentForm({
  defaultTest = "",
  defaultPackage = "",
}: {
  defaultTest?: string;
  defaultPackage?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const initialServiceSlug =
    services.find((service) => service.name === defaultTest)?.slug ?? "";
  const initialPackageSlug =
    packages.find((item) => item.title === defaultPackage)?.slug ?? "";
  const initialAppointmentType = initialPackageSlug ? "package" : "test";
  const [appointmentType, setAppointmentType] = useState<"test" | "package">(
    initialAppointmentType,
  );
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      serviceSlug: initialServiceSlug,
      packageSlug: initialPackageSlug,
      homeCollection: false,
    },
  });
  const homeCollection = watch("homeCollection");
  const [serverError, setServerError] = useState("");
  const onSubmit = async (values: AppointmentValues) => {
    setServerError("");
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientName: values.patientName,
        phone: values.mobile,
        email: values.email,
        serviceSlug: values.serviceSlug || null,
        packageSlug: values.packageSlug || null,
        appointmentDate: values.date,
        appointmentTime: values.time,
        homeCollection: values.homeCollection,
        address: values.address || null,
        notes: values.notes || null,
      }),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setServerError(
        body?.error ?? "We could not save your request. Please try again.",
      );
      return;
    }
    setSubmitted(true);
    reset({ serviceSlug: "", packageSlug: "", homeCollection: false });
    setAppointmentType("test");
  };
  const field = (name: keyof AppointmentValues) =>
    `${theme.components.input} mt-2`;
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-4 sm:grid-cols-2"
      >
        <label className="text-xs font-bold">
          Patient name
          <input
            {...register("patientName")}
            className={field("patientName")}
            placeholder="Your full name"
          />
          {errors.patientName && <Error text={errors.patientName.message} />}
        </label>
        <label className="text-xs font-bold">
          Mobile number
          <input
            {...register("mobile")}
            className={field("mobile")}
            placeholder="10-digit mobile number"
            inputMode="numeric"
          />
          {errors.mobile && <Error text={errors.mobile.message} />}
        </label>
        <label className="text-xs font-bold">
          Email
          <input
            {...register("email")}
            className={field("email")}
            placeholder="you@example.com"
            type="email"
          />
          {errors.email && <Error text={errors.email.message} />}
        </label>
        <div className="sm:col-span-2">
          <span className="text-xs font-bold">
            What would you like to book?
          </span>
          <div
            className="mt-2 grid grid-cols-2 rounded-2xl bg-slate-100 p-1"
            role="group"
            aria-label="Appointment type"
          >
            {(["test", "package"] as const).map((type) => {
              const selected = appointmentType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setAppointmentType(type);
                    setValue(
                      type === "test" ? "packageSlug" : "serviceSlug",
                      "",
                      { shouldValidate: true },
                    );
                  }}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition-all duration-300 ${selected ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  {type === "test" ? "Blood Test" : "Health Package"}
                </button>
              );
            })}
          </div>
        </div>
        {appointmentType === "test" ? (
          <label className="text-xs font-bold sm:col-span-2">
            Select test
            <select
              {...register("serviceSlug")}
              className={`${field("serviceSlug")} bg-white`}
            >
              <option value="">Choose a test</option>
              {services.map((service) => (
                <option key={service.id} value={service.slug}>
                  {service.name}
                </option>
              ))}
            </select>
            {errors.serviceSlug && <Error text={errors.serviceSlug.message} />}
          </label>
        ) : (
          <label className="text-xs font-bold sm:col-span-2">
            Select package
            <select
              {...register("packageSlug")}
              className={`${field("packageSlug")} bg-white`}
            >
              <option value="">Choose a health package</option>
              {packages.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
            {errors.packageSlug && <Error text={errors.packageSlug.message} />}
          </label>
        )}
        <label className="text-xs font-bold">
          Appointment date
          <input
            {...register("date")}
            className={field("date")}
            type="date"
            min={new Date().toISOString().split("T")[0]}
          />
          {errors.date && <Error text={errors.date.message} />}
        </label>
        <label className="text-xs font-bold">
          Appointment time
          <select {...register("time")} className={`${field("time")} bg-white`}>
            <option value="">Choose a time</option>
            <option>7:00 AM – 9:00 AM</option>
            <option>9:00 AM – 12:00 PM</option>
            <option>4:00 PM – 7:00 PM</option>
          </select>
          {errors.time && <Error text={errors.time.message} />}
        </label>
        <label className="flex items-center gap-3 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold sm:col-span-2">
          <input
            {...register("homeCollection")}
            type="checkbox"
            className="h-4 w-4 accent-blue-600"
          />{" "}
          I need a home sample collection
        </label>
        {homeCollection && (
          <label className="text-xs font-bold sm:col-span-2">
            Collection address
            <textarea
              {...register("address")}
              className={`${field("address")} min-h-24 resize-none`}
              placeholder="Street, locality, city"
            />
            {errors.address && <Error text={errors.address.message} />}
          </label>
        )}
        <label className="text-xs font-bold sm:col-span-2">
          Additional notes{" "}
          <span className="font-normal text-slate-400">(optional)</span>
          <textarea
            {...register("notes")}
            className={`${field("notes")} min-h-24 resize-none`}
            placeholder="Anything our care team should know?"
          />
          {errors.notes && <Error text={errors.notes.message} />}
        </label>
        {serverError && (
          <p
            role="alert"
            className="rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700 sm:col-span-2"
          >
            {serverError}
          </p>
        )}
        <button
          disabled={isSubmitting}
          className={`${theme.components.button.base} ${theme.components.button.primary} sm:col-span-2`}
        >
          {isSubmitting ? "Saving appointment..." : "Request appointment"}
        </button>
      </form>
      {submitted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
          className="fixed inset-0 z-60 grid place-items-center bg-slate-950/40 p-5 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-4xl bg-white p-8 text-center shadow-2xl">
            <button
              aria-label="Close success message"
              onClick={() => setSubmitted(false)}
              className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"
            >
              <X size={18} />
            </button>
            <CheckCircle2 size={48} className="mx-auto text-teal-500" />
            <h2
              id="success-title"
              className="mt-5 text-2xl font-extrabold text-[#17243b]"
            >
              Request received
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Thank you. Our care team will call you shortly to confirm your
              appointment.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className={`${theme.components.button.base} ${theme.components.button.dark} mt-7`}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
function Error({ text }: { text?: string }) {
  return text ? (
    <span className="mt-1 block text-xs font-medium text-rose-600">{text}</span>
  ) : null;
}
