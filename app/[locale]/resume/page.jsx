import Resume from "@/components/views/Resume";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = ({ params }) => pageMetadata(params.locale, "/resume", "resume");

export default function Page() {
  return <Resume />;
}
