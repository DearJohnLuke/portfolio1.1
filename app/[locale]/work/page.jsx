import Work from "@/components/views/Work";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = ({ params }) => pageMetadata(params.locale, "/work", "work");

export default function Page() {
  return <Work />;
}
