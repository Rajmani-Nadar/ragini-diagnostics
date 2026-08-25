import { z } from "zod";

export const appointmentPayloadSchema = z
  .object({
    patientName: z.string().trim().min(2).max(100),
    phone: z.string().regex(/^[6-9]\d{9}$/),
    email: z.string().email().max(160),
    serviceSlug: z.string().trim().max(100).optional().nullable(),
    packageSlug: z.string().trim().max(100).optional().nullable(),
    appointmentDate: z.coerce.date(),
    appointmentTime: z.string().trim().min(1).max(60),
    homeCollection: z.boolean().default(false),
    address: z.string().trim().max(300).optional().nullable(),
    notes: z.string().trim().max(500).optional().nullable(),
  })
  .superRefine((value, context) => {
    if (Boolean(value.serviceSlug) === Boolean(value.packageSlug)) {
      context.addIssue({
        code: "custom",
        path: ["serviceSlug"],
        message: "Exactly one service or package is required",
      });
    }
    if (value.homeCollection && !value.address)
      context.addIssue({
        code: "custom",
        path: ["address"],
        message: "Address is required for home collection",
      });
  });

export const appointmentUpdateSchema = z
  .object({
    status: z
      .enum(["Pending", "Confirmed", "Completed", "Cancelled"])
      .optional(),
    notes: z.string().trim().max(500).optional().nullable(),
  })
  .refine(
    (value) => Object.keys(value).length > 0,
    "At least one field is required",
  );
export type AppointmentPayload = z.infer<typeof appointmentPayloadSchema>;
