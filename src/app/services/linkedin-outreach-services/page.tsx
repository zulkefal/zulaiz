import { RedirectPage, redirectMetadata } from "@/components/redirect-page";

/* Old URL. Moved permanently to /services/linkedin-outreach/. */
const to = "/services/linkedin-outreach";

export const metadata = redirectMetadata(to, "LinkedIn Outreach Services");

export default function Page() {
  return <RedirectPage to={to} />;
}
