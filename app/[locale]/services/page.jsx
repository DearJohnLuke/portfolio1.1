import Services from "@/components/views/Services";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = ({ params }) => pageMetadata(params.locale, "/services", "services");

export default function Page() {
  return <Services />;
}
