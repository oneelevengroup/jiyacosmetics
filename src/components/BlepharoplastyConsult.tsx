import Reveal from "@/components/Reveal";
import BookButton from "@/components/BookButton";
import ConsultCTA from "@/components/home/ConsultCTA";

/**
 * Blepharoplasty consult page body. Copy is Dr. Jindal's, reproduced as written
 * (Appendix A of the build brief), in order. English only for now.
 *
 * Flags raised in the PR (built as written, not silently changed):
 *  - "Oxford" offices (NCO location, may be wrong for JIYA)
 *  - two phone numbers: 919-929-6006 booking (JIYA), 919-693-6661 emergency (NCO)
 *  - email corrected to info@jiyacosmetic.com (arrived mangled from the client)
 */
export default function BlepharoplastyConsult() {
  // SEO structured data (matches the blog's JSON-LD approach).
  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Dr. Sumeet Jindal, MD, explains what to expect before upper and lower blepharoplasty.",
    description:
      "Dr. Sumeet Jindal, MD, a board-certified ophthalmologist and eyelid surgeon, answers the questions patients ask most before upper and lower blepharoplasty (eyelid surgery).",
    thumbnailUrl: ["https://i.ytimg.com/vi/QIWQfesDvqU/hqdefault.jpg"],
    uploadDate: "2026-12-13", // FLAG: set the video's real upload date when known
    embedUrl: "https://www.youtube-nocookie.com/embed/QIWQfesDvqU",
    contentUrl: "https://youtu.be/QIWQfesDvqU",
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {/* Hero: H1 + subheading + top Book button (above the video, as requested) */}
      <section className="bg-noir pt-32 lg:pt-40">
        <div className="container-site max-w-4xl pb-10">
          <Reveal>
            <h1 className="font-display text-display-md font-light uppercase leading-tight text-gold lg:text-display-lg">
              Blepharoplasty (Eyelid Surgery) in Raleigh &amp; Oxford, NC with Dr. Sumeet Jindal, MD
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-2xl font-sans text-base font-light leading-relaxed text-cream/75">
              Upper and lower eyelid surgery at JIYA Facial Cosmetic Surgery and New
              Century Ophthalmology (NCO Eye Center)
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8">
              <BookButton label="Book a Consultation" className="btn-primary" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Intro + video */}
      <section className="bg-noir-deep py-14 lg:py-20">
        <div className="container-site max-w-4xl">
          <Reveal>
            <p className="font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
              Dr. Sumeet Jindal, MD, is a board-certified ophthalmologist and eyelid
              surgeon. He performs upper and lower blepharoplasty at JIYA Facial
              Cosmetic Surgery (pronounced &ldquo;Jee-ya&rdquo;) and New Century
              Ophthalmology, with offices in Raleigh and Oxford, North Carolina. His
              approach to eyelid surgery puts safety first, aims for natural results
              that last, and protects the long-term health of your eyes.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
              If you&rsquo;re getting ready for a consultation, start with the video
              below. Dr. Jindal answers the questions patients ask most, so your visit
              can focus on you and your goals.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto mt-10 aspect-[9/16] w-full max-w-[340px] overflow-hidden border border-cream/15">
              <iframe
                src="https://www.youtube-nocookie.com/embed/QIWQfesDvqU"
                title="Dr. Sumeet Jindal, MD, explains what to expect before upper and lower blepharoplasty."
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-4 max-w-3xl font-sans text-[0.8rem] font-light italic leading-relaxed text-cream/55">
              Dr. Sumeet Jindal, MD, explains what to expect before upper and lower
              blepharoplasty.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="bg-noir py-12 lg:py-16">
        <div className="container-site max-w-4xl">
          <Reveal as="div">
            <div className="border border-gold/40 bg-noir-2 p-7 lg:p-9">
              <h2 className="eyebrow text-gold">Key Takeaways</h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Upper eyelid surgery takes about 45 minutes. Lower eyelid surgery takes about 1 to 1.5 hours.",
                  "Most patients can wear makeup and go out in public in 7 to 10 days.",
                  "The final result takes about 6 months to settle.",
                  "Dr. Jindal preserves the blink muscle and protects the eyelid oil glands to help prevent dry eye.",
                  "Lower eyelid surgery is usually done from inside the eyelid, which helps prevent lower eyelid retraction.",
                  "Your eye health is checked, and dry eye treated, before surgery.",
                ].map((t, i) => (
                  <li key={i} className="flex gap-3 font-sans text-[0.95rem] font-light leading-relaxed text-cream/85">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body sections */}
      <section className="bg-noir-deep py-12 lg:py-16">
        <div className="container-site max-w-3xl space-y-12">
          <Block heading="Who Performs Your Eyelid Surgery?">
            <P>
              At NCO and JIYA, your surgeon will be Dr. Sumeet Jindal, MD (Dr. J), his
              colleague Dr. Prabakaran (Dr. P), or Dr. Carla Fernandez, a fully trained
              surgeon completing advanced fellowship training in eye and eyelid surgery
              at the practice. You&rsquo;ll know who your surgeon is before surgery day,
              and you&rsquo;re always welcome to ask about your care team.
            </P>
          </Block>

          <Block heading="Why Choose an Eye Surgeon for Eyelid Surgery?">
            <P>
              Because NCO is a full eye clinic, your eyelid surgery is planned around the
              health of your eyes, not just their appearance. If you have a history of
              eye problems or don&rsquo;t see an eye doctor regularly, you&rsquo;ll get a
              full eye exam first. The most common issue found is dry eye, which can get
              worse after eyelid surgery. It&rsquo;s treated ahead of time with eye
              drops, IPL light therapy, punctal plugs, or amniotic membranes. During
              surgery, Dr. Jindal protects your blink muscle and the meibomian glands,
              the oil glands in your eyelids. If you&rsquo;re interested, he can also
              discuss other ways to improve your vision, such as refractive lens
              exchange.
            </P>
          </Block>

          <Block heading="Upper Blepharoplasty (Upper Eyelid Surgery)">
            <P>
              Upper blepharoplasty can be as simple as removing extra skin, or it can
              include several steps tailored to you.
            </P>
            <SubLabel>How it&rsquo;s done</SubLabel>
            <List
              items={[
                "The incision follows your natural eyelid crease, then flares up and outward in a winged approach to treat hooding at the outer corner.",
                "Extra skin is removed, and as much as possible of the orbicularis muscle is preserved. This is the muscle that helps you blink. Losing it over time can weaken your blink and lead to dry eye.",
                "Only excess upper eyelid fat is removed or repositioned. Keeping volume avoids a hollow, sunken look.",
                "A droopy tear gland (lacrimal gland) is secured back into position.",
                "For patients with a heavier brow who aren't having a brow lift, an internal browpexy stabilizes the brow from the inside.",
                "Sutures are removed about a week later.",
              ]}
            />
            <P className="italic text-cream/65">
              Procedures sometimes combined: ptosis repair (lifting a droopy eyelid),
              fat pad sculpting, lacrimal gland repositioning, browpexy, and eyelid
              crease definition.
            </P>
          </Block>

          <Block heading="Lower Blepharoplasty (Lower Eyelid Surgery)">
            <List
              items={[
                "The fat pads are usually reached from the inside of the eyelid (transconjunctival approach). This avoids cutting through the skin and muscle and helps prevent lower eyelid retraction.",
                "Fat is sculpted, either removed or repositioned to smooth the hollow under the eye.",
                "Fat grafting is done at this stage, if it's part of your plan.",
                "Laser resurfacing tightens the lower eyelid skin.",
                "For patients with darker skin, who have a higher risk of pigment changes from laser, or patients with true excess skin, a conservative skin pinch is done just below the lashes.",
                "For a loose lower lid, a canthopexy or canthoplasty adds support at the outer corner.",
              ]}
            />
            <P className="italic text-cream/65">
              Procedures sometimes combined: fat transposition, fat grafting, laser
              resurfacing, skin pinch, canthopexy or canthoplasty, SOOF lift, and
              midface lift.
            </P>
          </Block>

          <Block heading="Fat Grafting Around the Eyes">
            <ol className="space-y-3">
              {[
                "A small area, usually the stomach or thigh, is numbed, and fat is collected with micro-liposuction through a tiny cannula.",
                "The fat is centrifuged and strained to remove blood, numbing fluid, and oils.",
                "It's filtered into a very small, smooth filler to help avoid lumps and bumps.",
                "It's placed deep on the bone, into the natural fat pads that have deflated, and never superficially.",
                "It can be refined further into nano fat, which is injected into the skin to improve skin quality.",
              ].map((t, i) => (
                <li key={i} className="flex gap-4 font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
                  <span className="font-display text-lg leading-none text-gold">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </Block>

          <Block heading="Does Eyelid Surgery Hurt?">
            <P>You have two options:</P>
            <List
              items={[
                "Awake: The only part that hurts is the numbing, a quick poke and burn. After that, most people just feel heat and pressure.",
                "Twilight anesthesia (IV sedation): You're asleep, but not so deeply that you need a breathing tube.",
              ]}
            />
            <P>
              After surgery, most patients say it&rsquo;s more uncomfortable than
              painful, mostly swelling and bruising. Drops or ointment help with
              irritation. A brow lift, especially an endoscopic brow lift, can cause a
              couple of days of tightness at the outer brow, and non-narcotic pain
              medicine usually takes care of it.
            </P>
          </Block>

          <Block heading="How Long Does Surgery Take?">
            <ConsultTable
              head={["Procedure", "Typical time"]}
              rows={[
                ["Upper blepharoplasty (with or without ptosis repair)", "About 45 minutes"],
                ["Lower blepharoplasty", "About 1 to 1.5 hours"],
                ["Brow lift", "About 45 minutes"],
              ]}
            />
            <P>
              If you&rsquo;re combining procedures, you&rsquo;ll get your own time
              estimate at your consultation.
            </P>
          </Block>

          <Block heading="Blepharoplasty Recovery Timeline">
            <ConsultTable
              head={["When", "What to expect"]}
              rows={[
                ["Next day", "Phone check-in"],
                ["About 1 week", "Upper eyelid sutures removed"],
                ["1 to 2 weeks", "First lower eyelid visit (often no sutures to remove), with phone or video check-ins before that"],
                ["7 to 10 days", "Most patients can wear makeup and go out in public"],
                ["First 2 weeks", "No heavy lifting or strenuous exercise"],
                ["After 2 weeks", "Ease back into your normal routine"],
                ["A couple of weeks", "Most patients are fairly happy with how they look"],
                ["About 6 months", "True final result; brow position, eyelid height, and fat graft volume can still shift until then"],
              ]}
            />
            <P>
              <strong className="font-normal text-cream">Traveling from out of town?</strong>{" "}
              Dissolvable sutures can be used, or you can be connected with a provider
              back home so your sutures come out on time.
            </P>
          </Block>

          <Block heading="Safety: How Dr. Jindal Lowers the Risks">
            <SubLabel>Vision loss (rare)</SubLabel>
            <P>
              The most serious risk of eyelid surgery is vision loss. It can happen if
              bleeding behind the eye raises pressure on the optic nerve, which is called
              orbital compartment syndrome. The risk is lowered by:
            </P>
            <ol className="space-y-3">
              {[
                "Sealing small blood vessels with cautery or laser whenever fat is treated",
                "Usually leaving the inner lower-lid incision unstitched, so blood has a way to escape",
                "Monitoring you after surgery before you go home, since this kind of bleeding most often shows up within the first few hours",
              ].map((t, i) => (
                <li key={i} className="flex gap-4 font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
                  <span className="font-display text-lg leading-none text-gold">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <SubLabel>Changes in eyelid shape</SubLabel>
            <List
              items={[
                "Lower lids: The goal is to avoid lower eyelid retraction, where the lid gets pulled down. In most patients, no lower eyelid skin is cut away; it's tightened with laser instead. When needed, a canthopexy or canthoplasty supports the outer corner.",
                "Upper lids: Multiple measurements make sure too much skin is never removed, so your eyelids can still close fully, especially while you sleep. This protects you from long-term dry eye.",
              ]}
            />
            <P>
              Even after surgery, you&rsquo;ll always have some wrinkles on your lower
              lids and some bunching when you smile. The goal is natural eyelids that
              keep their shape.
            </P>

            {/* Prominent safety warning (not body copy) */}
            <div className="mt-6 border-l-4 border-gold bg-noir-2 p-6">
              <p className="font-sans text-xs uppercase tracking-label text-gold">After surgery</p>
              <p className="mt-3 font-sans text-base font-light leading-relaxed text-cream">
                If you notice eye bulging, severe eye pain, or any loss of vision, call{" "}
                <a href="tel:+19196936661" className="font-normal text-gold underline underline-offset-4">
                  919-693-6661
                </a>{" "}
                immediately. If you can&rsquo;t reach us, go to the nearest emergency
                room.
              </p>
            </div>
          </Block>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-noir py-14 lg:py-20">
        <div className="container-site max-w-3xl">
          <h2 className="font-display text-display-md font-light uppercase text-cream">
            Frequently Asked Questions About Blepharoplasty
          </h2>
          <div className="mt-8 border-t border-cream/15">
            {FAQ.map((f, i) => (
              <div key={i} className="border-b border-cream/15 py-6">
                <h3 className="font-sans text-sm uppercase tracking-label text-cream">{f.q}</h3>
                <p className="mt-3 font-sans text-[0.9rem] font-light leading-relaxed text-cream/70">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="bg-noir-deep py-14 lg:py-20">
        <div className="container-site max-w-3xl">
          <h2 className="font-display text-display-md font-light uppercase text-gold">
            Schedule Your Blepharoplasty Consultation
          </h2>
          <p className="mt-6 font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
            Meet with Dr. Sumeet Jindal, MD, at JIYA Facial Cosmetic Surgery and NCO Eye
            Center in Raleigh or Oxford, NC. Have more questions? Write them down and
            bring them to your visit, or call us.
          </p>
          <div className="mt-6 space-y-1 font-sans text-[0.95rem] font-light text-cream/80">
            <p>
              Phone:{" "}
              <a href="tel:+19199296006" className="link-underline text-cream">
                919-929-6006
              </a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:info@jiyacosmetic.com" className="link-underline text-cream">
                info@jiyacosmetic.com
              </a>
            </p>
          </div>
          <div className="mt-8">
            <BookButton label="Request a Consultation" className="btn-primary" />
          </div>
          <p className="mt-10 font-sans text-[0.8rem] font-light italic leading-relaxed text-cream/55">
            This page is for educational purposes only and is not medical advice.
            Individual results vary. Your candidacy and surgical plan are determined at
            your consultation.
          </p>
        </div>
      </section>

      <ConsultCTA />
    </article>
  );
}

/* ---- small presentational helpers ---- */

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Reveal as="div">
      <h2 className="font-display text-2xl font-light uppercase leading-snug text-cream lg:text-3xl">
        {heading}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
    </Reveal>
  );
}

function P({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-sans text-[0.95rem] font-light leading-relaxed text-cream/80 ${className}`}>
      {children}
    </p>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return <p className="pt-2 font-sans text-sm italic text-cream/60">{children}</p>;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 font-sans text-[0.95rem] font-light leading-relaxed text-cream/80">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function ConsultTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-cream/25">
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="py-3 pr-4 text-left font-sans text-[0.7rem] uppercase tracking-label text-gold"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-cream/12 align-top">
              <th
                scope="row"
                className="w-1/2 py-4 pr-4 text-left font-sans text-[0.9rem] font-light leading-relaxed text-cream/90"
              >
                {r[0]}
              </th>
              <td className="py-4 font-sans text-[0.9rem] font-light leading-relaxed text-cream/70">
                {r[1]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FAQ: { q: string; a: string }[] = [
  {
    q: "Who is Dr. Sumeet Jindal, MD?",
    a: "Dr. Sumeet Jindal, MD, is a board-certified ophthalmologist and eyelid surgeon at New Century Ophthalmology (NCO Eye Center) and JIYA Facial Cosmetic Surgery in Raleigh and Oxford, NC. He performs upper and lower blepharoplasty, ptosis repair, brow surgery, fat grafting, and cataract and refractive lens surgery.",
  },
  {
    q: "What is JIYA Facial Cosmetic Surgery?",
    a: "JIYA (pronounced “Jee-ya”) Facial Cosmetic Surgery is Dr. Sumeet Jindal's facial cosmetic surgery practice. It offers eyelid surgery, brow surgery, and fat grafting, with offices in Raleigh and Oxford, North Carolina.",
  },
  {
    q: "Does blepharoplasty hurt?",
    a: "The numbing is a quick poke and burn. After that, most patients feel only heat and pressure, and recovery is usually more uncomfortable than painful.",
  },
  {
    q: "How long is recovery after eyelid surgery?",
    a: "Most patients can wear makeup and go out in public in 7 to 10 days. Avoid heavy lifting and strenuous exercise for 2 weeks.",
  },
  {
    q: "When will I see my final blepharoplasty results?",
    a: "Most patients are fairly happy within a couple of weeks. The true final result takes about 6 months.",
  },
  {
    q: "Is lower blepharoplasty done from the inside or outside?",
    a: "Usually from the inside (transconjunctival approach). It's a safer approach that helps prevent lower eyelid retraction.",
  },
  {
    q: "Can eyelid surgery cause dry eye?",
    a: "It can make existing dry eye worse. That's why dry eye is treated before surgery, and the blink muscle and eyelid oil glands are protected during surgery.",
  },
  {
    q: "Can I combine eyelid surgery with other procedures?",
    a: "Yes. Common combinations include ptosis repair, a brow lift, fat grafting, and laser resurfacing. Your plan is built around your anatomy and goals.",
  },
];
