import { notFound } from "next/navigation";

// Any unknown path under a language renders the localised not-found page instead of Next's default English one.
export default function CatchAll() {
  notFound();
}
