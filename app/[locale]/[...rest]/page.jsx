import { notFound } from "next/navigation";

// Any unknown address under /en, /fr or /nl shows the 404 page in that language's layout.
export default function CatchAll() {
  notFound();
}
