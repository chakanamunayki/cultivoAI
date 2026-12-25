import { notFound } from "next/navigation";

/** Any address that isn't a page. Shows not-found.tsx inside this language's layout. */
export default function Page() {
  notFound();
}
