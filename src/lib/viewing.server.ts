import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import { getProperty } from "./properties";
import type { ViewingRequestInput } from "./viewing-schema";

export async function saveViewingRequest(data: ViewingRequestInput): Promise<{ ok: boolean }> {
  const property = getProperty(data.propertySlug);
  if (!property) return { ok: false };

  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("viewing_requests").insert({
    id,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone,
    property_slug: property.slug,
    property_name: property.name,
    preferred_date: data.preferredDate,
    preferred_time: data.preferredTime,
    message: data.message,
  });
  if (error) {
    console.error("viewing request not saved", error.message);
    return { ok: false };
  }
  if (data.trap) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New private viewing request",
      text: [
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Residence: ${property.name}, ${property.location}`,
        `Preferred date: ${data.preferredDate}`,
        `Preferred time: ${data.preferredTime}`,
        "",
        data.message || "(no message)",
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `viewing-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
