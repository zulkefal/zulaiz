import type { Post } from "@/lib/blog";
import { bestB2bAppointmentSettingServices } from "./best-b2b-appointment-setting-services";
import { linkedinLeadGenerationAgencyCost } from "./linkedin-lead-generation-agency-cost";
import { linkedinOutreachTemplates } from "./linkedin-outreach-templates";

/* Every article, published or scheduled. lib/blog.ts decides what is live. */
export const posts: Post[] = [
  bestB2bAppointmentSettingServices,
  linkedinLeadGenerationAgencyCost,
  linkedinOutreachTemplates,
];
