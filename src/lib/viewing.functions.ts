import { createServerFn } from "@tanstack/react-start";

import { viewingRequestSchema } from "./viewing-schema";
import { saveViewingRequest } from "./viewing.server";

export const requestViewing = createServerFn({ method: "POST" })
  .inputValidator((d) => viewingRequestSchema.parse(d))
  .handler(async ({ data }) => saveViewingRequest(data));
