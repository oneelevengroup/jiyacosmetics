/**
 * /pricing content, EN + ES. Figures are transcribed exactly from Dr. Jindal's
 * December price list (see build brief). Do not round, reformat, or clean up any
 * price. 36 line items across five sections.
 *
 * Note: no surgeon is named anywhere except the Teaching Cases section, by design.
 */

export type PriceRow = { item: string; price: string };
export type PriceSection = {
  heading: string;
  intro?: string;
  note?: string;
  rows: PriceRow[];
};
export type PricingContent = {
  title: string;
  disclaimer: string;
  sections: PriceSection[];
  insurance: string;
};

const en: PricingContent = {
  title: "Pricing",
  disclaimer: "Prices do not include facility or anesthesia fees.",
  sections: [
    {
      heading: "Surgical",
      rows: [
        { item: "Brow Lift", price: "$6,000" },
        { item: "Upper Blepharoplasty", price: "$6,000" },
        { item: "Ptosis Repair", price: "$6,000" },
        { item: "Lower Blepharoplasty (eye bag removal only)", price: "$6,000" },
        { item: "Lower Lid Skin Pinch", price: "$6,000" },
        { item: "Periocular Fat Grafting", price: "$6,000" },
        { item: "Canthopexy", price: "$6,000" },
        { item: "Canthoplasty", price: "$10,000" },
        { item: "Endoscopic Midface Lift", price: "$15,000" },
        { item: "Laser Resurfacing, Eyelids", price: "$3,000" },
        { item: "Laser Resurfacing, Full Face", price: "$4,500" },
        { item: "Chalazion / Stye Drainage", price: "$500" },
        { item: "Xanthelasma Removal", price: "$2,500" },
        {
          item: "Eyelid Lesion Removal",
          price:
            "$500 to $5,000, depending on the size of the lesion and the reconstruction required",
        },
        { item: "Ectropion / Entropion Repair", price: "$2,500 per eyelid" },
        { item: "Eyelash Electrolysis", price: "$500" },
        {
          item: "IV Sedation (required for lower blepharoplasty, endoscopic midface lifts and endoscopic brow lifts; optional for other procedures)",
          price: "$2,500",
        },
      ],
    },
    {
      heading: "Hair Restoration",
      rows: [
        { item: "FUE Hair Transplant", price: "$7,500 to $12,500" },
        { item: "Eyebrow Transplant", price: "$6,000" },
        { item: "Nanofat Regenerative Hair Restoration", price: "$3,000" },
        { item: "Exosome Regenerative Hair Restoration", price: "$1,500" },
      ],
    },
    {
      heading: "Non-Surgical and Injectables",
      rows: [
        { item: "Microneedling", price: "$300" },
        { item: "RF Microneedling", price: "$800" },
        {
          item: "Nanofat Microneedling, Face and Neck",
          price:
            "$3,000, typically done in conjunction with laser resurfacing, fat grafting or other procedures",
        },
        { item: "Nanofat Under Eyes", price: "$5,000" },
        { item: "Botox / Neuromodulator Injection", price: "$15 per unit with MD, $12 per unit with PA" },
        { item: "Filler", price: "$800 to $1,200 per syringe" },
        { item: "PRX Facial", price: "$300" },
        { item: "UltraClear Light Resurfacing", price: "$800 per session, $2,000 for three" },
        { item: "IPL, Face and Neck", price: "$2,000, includes up to four treatments" },
      ],
    },
    {
      heading: "Eye Wellness",
      rows: [
        { item: "IPL for Dry Eye (includes gland expression)", price: "$1,600, includes up to four treatments" },
        { item: "Amniotic Membrane / Stem Cell for Dry Eye", price: "$2,000" },
        { item: "Punctal Plugs", price: "$500" },
      ],
    },
    {
      heading: "Teaching Cases with Dr. Carla Fernandez",
      intro:
        "These cases are performed by Dr. Carla Fernandez, MD, an ophthalmologist currently undergoing fellowship training at our center, in conjunction with Dr. Sumeet Jindal. Photos and videos will be used for teaching purposes.",
      note: "Teaching case pricing includes the anesthesia noted above.",
      rows: [
        { item: "Upper Blepharoplasty, with or without ptosis repair", price: "$4,000, local anesthesia" },
        {
          item: "Lower Blepharoplasty, with fat grafting and laser resurfacing of the lower lids",
          price: "$6,000, includes twilight anesthesia fees",
        },
        { item: "Brow Lift", price: "$6,000, includes twilight anesthesia fees" },
      ],
    },
  ],
  insurance:
    "JIYA does not file insurance and does not take insurance. Patients who wish to seek insurance reimbursement will be provided with operative reports and CPT codes so they can submit to their insurer on their own, after they have fully paid for and undergone their procedure.",
};

const es: PricingContent = {
  title: "Precios",
  disclaimer: "Los precios no incluyen honorarios de instalación ni de anestesia.",
  sections: [
    {
      heading: "Cirugía",
      rows: [
        { item: "Lifting de Cejas", price: "$6,000" },
        { item: "Blefaroplastia Superior", price: "$6,000" },
        { item: "Corrección de Ptosis", price: "$6,000" },
        { item: "Blefaroplastia Inferior (solo extracción de bolsas)", price: "$6,000" },
        { item: "Pinzamiento de Piel del Párpado Inferior", price: "$6,000" },
        { item: "Injerto de Grasa Periocular", price: "$6,000" },
        { item: "Cantopexia", price: "$6,000" },
        { item: "Cantoplastia", price: "$10,000" },
        { item: "Lifting Endoscópico del Tercio Medio", price: "$15,000" },
        { item: "Rejuvenecimiento con Láser de Párpados", price: "$3,000" },
        { item: "Rejuvenecimiento con Láser de Rostro Completo", price: "$4,500" },
        { item: "Drenaje de Chalazión / Orzuelo", price: "$500" },
        { item: "Extirpación de Xantelasma", price: "$2,500" },
        {
          item: "Extirpación de Lesión Palpebral",
          price: "$500 a $5,000, depende del tamaño de la lesión y de la reconstrucción necesaria",
        },
        { item: "Corrección de Ectropión / Entropión", price: "$2,500 por párpado" },
        { item: "Electrólisis de Pestañas", price: "$500" },
        {
          item: "Sedación Intravenosa (requerida para blefaroplastia inferior, lifting endoscópico del tercio medio y lifting endoscópico de cejas; opcional para otros procedimientos)",
          price: "$2,500",
        },
      ],
    },
    {
      heading: "Restauración Capilar",
      rows: [
        { item: "Trasplante Capilar FUE", price: "$7,500 a $12,500" },
        { item: "Trasplante de Cejas", price: "$6,000" },
        { item: "Terapia Capilar con Células Madre (Nanofat)", price: "$3,000" },
        { item: "Terapia Capilar con Exosomas", price: "$1,500" },
      ],
    },
    {
      heading: "No Quirúrgico e Inyectables",
      rows: [
        { item: "Microagujas", price: "$300" },
        { item: "Microagujas con Radiofrecuencia", price: "$800" },
        {
          item: "Microagujas con Nanofat, Rostro y Cuello",
          price:
            "$3,000, normalmente se realiza junto con rejuvenecimiento con láser, injerto de grasa u otros procedimientos",
        },
        { item: "Nanofat para el Contorno de Ojos", price: "$5,000" },
        {
          item: "Bótox / Neuromodulador",
          price: "$15 por unidad con médico, $12 por unidad con asistente médico (PA)",
        },
        { item: "Rellenos", price: "$800 a $1,200 por jeringa" },
        { item: "Facial PRX", price: "$300" },
        { item: "Rejuvenecimiento con Láser UltraClear", price: "$800 por sesión, $2,000 por 3 sesiones" },
        { item: "IPL Rostro / Cuello", price: "$2,000, incluye hasta 4 tratamientos" },
      ],
    },
    {
      heading: "Bienestar Ocular",
      rows: [
        { item: "IPL para Ojo Seco (incluye expresión de glándulas)", price: "$1,600, incluye hasta 4 tratamientos" },
        { item: "Membrana Amniótica / Células Madre para Ojo Seco", price: "$2,000" },
        { item: "Tapones Lagrimales", price: "$500" },
      ],
    },
    {
      heading: "Casos de Enseñanza con la Dra. Carla Fernandez",
      intro:
        "Estos casos son realizados por la Dra. Carla Fernandez, MD, oftalmóloga que actualmente cursa su formación de fellowship en nuestro centro, junto con el Dr. Sumeet Jindal. Se utilizarán fotos y videos con fines docentes.",
      note: "Los precios de los casos de enseñanza incluyen la anestesia indicada arriba.",
      rows: [
        { item: "Blefaroplastia Superior, con o sin corrección de ptosis", price: "$4,000, anestesia local" },
        {
          item: "Blefaroplastia Inferior, con injerto de grasa y rejuvenecimiento con láser de párpados inferiores",
          price: "$6,000, incluye honorarios de sedación",
        },
        { item: "Lifting de Cejas", price: "$6,000, incluye honorarios de sedación" },
      ],
    },
  ],
  insurance:
    "JIYA no factura seguros ni acepta seguros. Los pacientes que deseen solicitar un reembolso a su aseguradora recibirán los informes quirúrgicos y los códigos CPT para presentarlos por su cuenta, después de haber pagado en su totalidad y de haberse realizado el procedimiento.",
};

export const pricing: Record<"en" | "es", PricingContent> = { en, es };
