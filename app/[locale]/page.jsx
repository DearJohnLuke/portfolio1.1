import Home from "@/components/views/Home";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = ({ params }) => pageMetadata(params.locale, "/", null);

export default function Page() {
  return <Home />;
}
