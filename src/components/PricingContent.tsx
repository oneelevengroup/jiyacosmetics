import Reveal from "@/components/Reveal";
import ConsultCTA from "@/components/home/ConsultCTA";
import { pricing } from "@/content/pricing";
import { getUI, type Locale } from "@/content/i18n";

/**
 * Shared /pricing body (EN + ES). Two-column tables (procedure, price) on the
 * site's dark/gold tokens. Disclaimer sits directly under the heading above the
 * first table; the teaching-case anesthesia note sits under that section's table;
 * the insurance paragraph is a distinct block at the bottom.
 */
export default function PricingContent({ locale = "en" }: { locale?: Locale }) {
  const data = pricing[locale === "es" ? "es" : "en"];
  const ui = getUI(locale);

  return (
    <>
      {/* Hero + disclaimer */}
      <section className="bg-noir pt-32 lg:pt-40">
        <div className="container-site pb-10 lg:pb-12">
          <Reveal>
            <span className="eyebrow text-gold">{ui.brandLine}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-display-lg font-light uppercase text-gold">
              {data.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl font-sans text-sm font-light uppercase leading-relaxed tracking-[0.12em] text-cream/75">
              {data.disclaimer}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tables */}
      <section className="bg-noir-deep py-14 lg:py-20">
        <div className="container-site max-w-4xl space-y-16 lg:space-y-20">
          {data.sections.map((sec) => (
            <Reveal as="div" key={sec.heading}>
              <h2 className="font-display text-display-md font-light uppercase text-cream">
                {sec.heading}
              </h2>
              {sec.intro && (
                <p className="mt-5 max-w-3xl font-sans text-[0.95rem] font-light leading-relaxed text-cream/70">
                  {sec.intro}
                </p>
              )}
              <table className="mt-7 w-full border-collapse">
                <tbody>
                  {sec.rows.map((r, i) => (
                    <tr key={i} className="border-b border-cream/12 align-top">
                      <th
                        scope="row"
                        className="w-[58%] py-4 pr-5 text-left font-sans text-[0.95rem] font-light leading-relaxed text-cream/90"
                      >
                        {r.item}
                      </th>
                      <td className="py-4 pl-2 text-right font-sans text-[0.95rem] font-light leading-relaxed text-gold">
                        {r.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sec.note && (
                <p className="mt-4 font-sans text-[0.8rem] font-light italic leading-relaxed text-cream/60">
                  {sec.note}
                </p>
              )}
            </Reveal>
          ))}

          {/* Insurance */}
          <Reveal as="div">
            <div className="border border-cream/15 bg-noir p-7 lg:p-9">
              <p className="font-sans text-[0.95rem] font-light leading-relaxed text-cream/70">
                {data.insurance}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ConsultCTA
        locale={locale}
        subtitle={
          locale === "es"
            ? "Reserva una consulta para crear tu plan de tratamiento personalizado."
            : "Book a consultation to build your personalized treatment plan."
        }
      />
    </>
  );
}
