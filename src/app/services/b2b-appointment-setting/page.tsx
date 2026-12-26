import { RedirectPage, redirectMetadata } from "@/components/redirect-page";

/* Old URL. Moved permanently to /services/appointment-setting/. */
const to = "/services/appointment-setting";

export const metadata = redirectMetadata(to, "B2B Appointment Setting Services");

export default function Page() {
  return <RedirectPage to={to} />;
}
