import type { Metadata } from "next";
import PricingContent from "@/components/PricingContent";

export const metadata: Metadata = {
  title: "Precios",
  description:
    "Precios de cirugía de párpados, restauración capilar, tratamientos no quirúrgicos y bienestar ocular en JIYA, Raleigh, NC. Los precios no incluyen honorarios de instalación ni de anestesia.",
};

export default function PricingPageEs() {
  return <PricingContent locale="es" />;
}
