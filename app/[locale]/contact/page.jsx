import Contact from "@/components/views/Contact";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = ({ params }) => pageMetadata(params.locale, "/contact", "contact");

export default function Page() {
  return <Contact />;
}
