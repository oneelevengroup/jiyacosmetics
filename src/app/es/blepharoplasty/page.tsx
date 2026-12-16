import type { Metadata } from "next";
import BlepharoplastyConsult from "@/components/BlepharoplastyConsult";

// Spanish copy for the consult page is not yet written, so /es/blepharoplasty
// serves the English page (keeps the EN<->ES language toggle from 404ing).
// Flagged in the PR; swap in Spanish copy when it exists.
export const metadata: Metadata = {
  title: "Blepharoplasty (Eyelid Surgery)",
  description:
    "Upper and lower eyelid surgery with Dr. Sumeet Jindal, MD, at JIYA Facial Cosmetic Surgery and NCO Eye Center in Raleigh, NC.",
};

export default function BlepharoplastyPageEs() {
  return <BlepharoplastyConsult />;
}
