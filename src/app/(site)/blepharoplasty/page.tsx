import type { Metadata } from "next";
import BlepharoplastyConsult from "@/components/BlepharoplastyConsult";

export const metadata: Metadata = {
  title: "Blepharoplasty (Eyelid Surgery)",
  description:
    "Upper and lower eyelid surgery with Dr. Sumeet Jindal, MD, a board-certified ophthalmologist and eyelid surgeon, at JIYA Facial Cosmetic Surgery and NCO Eye Center in Raleigh, NC.",
};

export default function BlepharoplastyPage() {
  return <BlepharoplastyConsult />;
}
