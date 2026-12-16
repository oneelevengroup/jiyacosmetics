import type { Metadata } from "next";
import PricingContent from "@/components/PricingContent";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pricing for eyelid surgery, hair restoration, non-surgical treatments, and eye wellness at JIYA in Raleigh, NC. Prices do not include facility or anesthesia fees.",
};

export default function PricingPage() {
  return <PricingContent locale="en" />;
}
