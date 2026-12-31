/**
 * JIYA blog posts.
 *
 * Each post goes live at 6:00am Eastern on its `date` (pages revalidate hourly),
 * so future posts can sit here and publish on schedule. Body is a list of simple
 * blocks: paragraph (p), heading (h2) or bullet list (ul).
 */

export type BlogBlock =
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** Publish date, YYYY-MM-DD (Eastern). */
  date: string;
  blocks: BlogBlock[];
};

export const blogAuthor = {
  name: "Dr. Sumeet Jindal, MD",
  role: "Board-certified ophthalmologist, oculofacial surgeon",
};

export const posts: BlogPost[] = [
  {
    "slug": "meet-dr-sumeet-jindal",
    "title": "Meet Dr. Sumeet Jindal, the Eye Surgeon Behind JIYA",
    "description": "Dr. Sumeet Jindal is a board-certified ophthalmologist with oculoplastic and facial cosmetic fellowship training. Here's who he is and how he approaches eyelid and facial surgery at JIYA.",
    "date": "2026-12-12",
    "blocks": [
      {
        "t": "p",
        "x": "Patients come to JIYA for eyelid and facial surgery because Dr. Jindal is an eye surgeon. They want someone who understands the eye itself operating around it."
      },
      {
        "t": "p",
        "x": "Dr. Sumeet Jindal, MD, MBA, is a board-certified ophthalmologist and the founder of JIYA, the Jindal Institute for Youthful Aging, in Brier Creek. His training spans eye microsurgery and oculoplastic and facial cosmetic surgery."
      },
      {
        "t": "h2",
        "x": "His training"
      },
      {
        "t": "p",
        "x": "Dr. Jindal grew up in Oxford, North Carolina. He was accepted directly out of high school into a combined BS/MD/MBA program and earned his medical degree at East Carolina University's Brody School of Medicine. His surgical training was at Virginia Commonwealth University."
      },
      {
        "t": "p",
        "x": "From there he completed a post-doctoral fellowship in medical retina at Duke University, then a specialized fellowship in oculoplastic and facial cosmetic surgery in Orlando, Florida. That fellowship is where eye surgery and facial aesthetics meet: the eyelids, the brows and the face, including facelift surgery."
      },
      {
        "t": "h2",
        "x": "Why it matters for your eyelids"
      },
      {
        "t": "p",
        "x": "Your eyelids aren't just skin. They protect your eye, keep it moist and affect how you see. A surgeon who understands the eye itself plans eyelid surgery around how your eyes work, not just how they look."
      },
      {
        "t": "p",
        "x": "That's the background Dr. Jindal brings to every blepharoplasty, brow lift and facial procedure at JIYA."
      },
      {
        "t": "h2",
        "x": "Come meet him"
      },
      {
        "t": "p",
        "x": "Consultations at JIYA are one-on-one with your surgeon. Bring your questions, bring photos of what bothers you, and expect an honest answer about what will and won't help."
      },
      {
        "t": "p",
        "x": "Call (919) 929-6006 or use our contact form to book."
      }
    ]
  },
  {
    "slug": "lower-eyelid-surgery-patients-look-like-themselves-again",
    "title": "\"I Look Like Myself Again\": What Lower Eyelid Surgery Patients Tell Us",
    "description": "Lower blepharoplasty patients at JIYA describe looking rested and like themselves again. Here's what the procedure does and what a good result looks like.",
    "date": "2026-12-13",
    "blocks": [
      {
        "t": "p",
        "x": "Of everything patients say after lower eyelid surgery, one phrase comes up more than any other: \"I look like myself again.\""
      },
      {
        "t": "p",
        "x": "That's the goal. Not a new face. Yours, just rested."
      },
      {
        "t": "h2",
        "x": "What lower blepharoplasty actually does"
      },
      {
        "t": "p",
        "x": "Under eye bags usually come from fat that has shifted forward as the tissue around the eye loosens with age. Lower blepharoplasty repositions or removes that fat and smooths the transition between the lower lid and cheek."
      },
      {
        "t": "p",
        "x": "At JIYA, the approach depends on what's causing the bags. For many patients, the incision can go on the inside of the lower lid, so there's no visible scar on the skin."
      },
      {
        "t": "h2",
        "x": "What a good result looks like"
      },
      {
        "t": "p",
        "x": "Look at what didn't change. Eye shape stays the same. The lower lid keeps its natural position. The hollow look that can come from removing too much fat isn't there. Good lower eyelid surgery should be hard to spot."
      },
      {
        "t": "h2",
        "x": "Is it right for you?"
      },
      {
        "t": "p",
        "x": "Lower blepharoplasty is a fit for people with puffy bags that don't go away with sleep or skincare. If your concern is mostly dark color or fine lines, a non-surgical option may make more sense, and we'll tell you that."
      },
      {
        "t": "p",
        "x": "Book a consultation at (919) 929-6006."
      }
    ]
  },
  {
    "slug": "upper-eyelid-surgery-what-patients-notice-first",
    "title": "Upper Eyelid Surgery: What Patients Notice First",
    "description": "Upper blepharoplasty removes the heavy skin that makes eyes look tired. Here's what JIYA patients notice first and what changes.",
    "date": "2026-12-14",
    "blocks": [
      {
        "t": "p",
        "x": "Ask an upper eyelid patient what changed and you rarely hear \"my eyelids.\" You hear \"people stopped asking if I'm tired.\" Or \"I can put on eye makeup again.\""
      },
      {
        "t": "h2",
        "x": "What upper blepharoplasty does"
      },
      {
        "t": "p",
        "x": "Over time, the skin of the upper lid stretches and folds down over the crease. For some people it just looks heavy. For others it sits on the lashes and gets in the way of their vision."
      },
      {
        "t": "p",
        "x": "Upper blepharoplasty removes that extra skin, and sometimes a small amount of fat, so the crease shows again. At JIYA it's often done under local anesthesia in our in-office surgical suite."
      },
      {
        "t": "h2",
        "x": "What changes and what doesn't"
      },
      {
        "t": "p",
        "x": "The goal is a lid that looks open and rested, not surprised. Your natural eye shape and the fullness that keeps eyes looking youthful should stay put. That balance is the difference between \"you look great\" and \"did you have something done?\""
      },
      {
        "t": "h2",
        "x": "Two surgeons, two price points"
      },
      {
        "t": "p",
        "x": "Upper blepharoplasty at JIYA is performed by both Dr. Sumeet Jindal and Dr. Samantha Prabakaran. Both are board-certified ophthalmologists with oculofacial fellowship training. Ask about current pricing for each when you call."
      },
      {
        "t": "p",
        "x": "Book at (919) 929-6006."
      }
    ]
  },
  {
    "slug": "why-dr-jindal-often-recommends-less",
    "title": "Why Dr. Jindal Often Recommends Less",
    "description": "JIYA patients say Dr. Jindal recommended less than other surgeons did. Here's why a conservative approach is built into how he plans surgery.",
    "date": "2026-12-15",
    "blocks": [
      {
        "t": "p",
        "x": "Some of what patients mention most in their reviews isn't about a dramatic result. They're about what Dr. Jindal didn't recommend."
      },
      {
        "t": "h2",
        "x": "Why less is often better around the eyes"
      },
      {
        "t": "p",
        "x": "The eyelids and midface have very little room for error. Remove too much skin and the lid can't close comfortably. Remove too much fat and the eye looks hollow. The safest, most natural results usually come from doing exactly what's needed and stopping there."
      },
      {
        "t": "p",
        "x": "That's how Dr. Jindal plans. He looks at what's actually causing your concern, then matches the smallest effective treatment to it. Sometimes that's surgery. Sometimes it's a non-surgical treatment. Sometimes it's waiting."
      },
      {
        "t": "h2",
        "x": "What that looks like at your consult"
      },
      {
        "t": "ul",
        "items": [
          "He'll tell you what he sees, including what he wouldn't change",
          "If a smaller procedure will get you there, that's what he'll recommend first",
          "If you're not a good candidate yet, he'll say so"
        ]
      },
      {
        "t": "p",
        "x": "Book a consultation at (919) 929-6006."
      }
    ]
  },
  {
    "slug": "blepharoplasty-recovery-week-by-week",
    "title": "Blepharoplasty Recovery, Week by Week",
    "description": "What eyelid surgery recovery really looks like, from day one to six months, so you know what's normal and when you'll see your final result.",
    "date": "2026-12-16",
    "blocks": [
      {
        "t": "p",
        "x": "The number one question we get before eyelid surgery: \"How long until I look normal?\" Here's the honest timeline. Every patient heals a little differently, and your surgeon will give you instructions specific to you."
      },
      {
        "t": "h2",
        "x": "Days 1 to 3"
      },
      {
        "t": "p",
        "x": "Expect swelling and some bruising. Cold compresses and keeping your head elevated help most. Your eyes may feel tight or dry, and your vision can be a little blurry from ointment."
      },
      {
        "t": "h2",
        "x": "Week 1"
      },
      {
        "t": "p",
        "x": "Swelling starts to go down. Sutures, if you have them, usually come out around this point. Most people feel comfortable running errands, maybe with sunglasses."
      },
      {
        "t": "h2",
        "x": "Weeks 2 to 3"
      },
      {
        "t": "p",
        "x": "Most bruising has faded. Many patients go back to work and social plans. The eyelids can still look a bit puffy or uneven, especially in the morning."
      },
      {
        "t": "h2",
        "x": "Month 1 to 3"
      },
      {
        "t": "p",
        "x": "This is the stretch where patients get impatient. The lids are close, but small amounts of swelling are still settling. It's common for one side to look slightly different from the other during this time. That usually evens out as healing finishes."
      },
      {
        "t": "h2",
        "x": "Months 3 to 6"
      },
      {
        "t": "p",
        "x": "Scars soften and fade. This is when you see your real result."
      },
      {
        "t": "h2",
        "x": "When to call us"
      },
      {
        "t": "p",
        "x": "Call right away if you have sudden or severe pain, a change in your vision, or swelling that gets worse instead of better. We'd always rather hear from you."
      },
      {
        "t": "p",
        "x": "Questions about recovery? Call (919) 929-6006."
      }
    ]
  },
  {
    "slug": "meet-dr-samantha-prabakaran",
    "title": "Meet Dr. Samantha Prabakaran",
    "description": "Dr. Samantha Prabakaran is a board-certified ophthalmologist with oculofacial fellowship training, focused on eyelid and brow rejuvenation at JIYA in Raleigh.",
    "date": "2026-12-17",
    "blocks": [
      {
        "t": "p",
        "x": "Patients now fly in to Raleigh for eyelid surgery with Dr. Samantha Prabakaran. Here's who she is."
      },
      {
        "t": "h2",
        "x": "Her background"
      },
      {
        "t": "p",
        "x": "Dr. Prabakaran is a board-certified ophthalmologist with fellowship training in oculofacial surgery. Like Dr. Jindal, she came to eyelid surgery through the eye itself, which shapes how carefully she plans every procedure. Her focus at JIYA is eyelid and brow rejuvenation."
      },
      {
        "t": "h2",
        "x": "Booking with Dr. P"
      },
      {
        "t": "p",
        "x": "Upper blepharoplasty with Dr. Prabakaran is available at a different price point than with Dr. Jindal. Ask about current pricing when you call (919) 929-6006."
      }
    ]
  },
  {
    "slug": "upper-vs-lower-blepharoplasty",
    "title": "Upper vs. Lower Blepharoplasty: Which One Do You Need?",
    "description": "Upper and lower blepharoplasty treat different problems. Here's how to tell which one fits your concern.",
    "date": "2026-12-18",
    "blocks": [
      {
        "t": "p",
        "x": "People often come in asking for \"eyelid surgery\" without knowing there are two very different procedures. Here's the quick version."
      },
      {
        "t": "h2",
        "x": "Upper blepharoplasty"
      },
      {
        "t": "p",
        "x": "Treats: heavy, hooded or droopy upper lids. Excess skin that hides the crease or sits on the lashes."
      },
      {
        "t": "p",
        "x": "You might need it if: your eyelids feel heavy by the end of the day, eye makeup disappears into the fold, or you lift your brows to see better."
      },
      {
        "t": "h2",
        "x": "Lower blepharoplasty"
      },
      {
        "t": "p",
        "x": "Treats: under eye bags and puffiness that don't go away with rest."
      },
      {
        "t": "p",
        "x": "You might need it if: you look tired even when you're not, and concealer doesn't fix it."
      },
      {
        "t": "h2",
        "x": "When it's both"
      },
      {
        "t": "p",
        "x": "Some patients have both concerns and choose to treat them together. Others start with one. There's no wrong answer, and your surgeon will walk you through the tradeoffs."
      },
      {
        "t": "h2",
        "x": "When it's neither"
      },
      {
        "t": "p",
        "x": "Sometimes what looks like an eyelid problem is actually a low brow, a drooping eyelid muscle (ptosis), or volume loss in the cheek. Those need different treatments. Figuring that out is the first thing that happens at a JIYA consult."
      },
      {
        "t": "p",
        "x": "Book at (919) 929-6006."
      }
    ]
  },
  {
    "slug": "what-happens-at-a-jiya-consultation",
    "title": "What Actually Happens at a JIYA Consultation",
    "description": "What to expect at a cosmetic consultation at JIYA in Brier Creek, from the questions we ask to how we build your plan.",
    "date": "2026-12-19",
    "blocks": [
      {
        "t": "p",
        "x": "A consultation shouldn't feel like a sales pitch. Here's what happens when you come in."
      },
      {
        "t": "h2",
        "x": "Before you arrive"
      },
      {
        "t": "p",
        "x": "We'll ask what bothers you and how long it's bothered you. Photos from 5 or 10 years ago are genuinely helpful, so bring a couple if you have them."
      },
      {
        "t": "h2",
        "x": "In the room"
      },
      {
        "t": "p",
        "x": "You'll meet with your surgeon one-on-one. Expect them to:"
      },
      {
        "t": "ul",
        "items": [
          "Look at your eyelids, brows and midface together, not just the spot you pointed to",
          "Check how your eyelids function, not just how they look",
          "Ask about your health, medications and any past procedures",
          "Show you before and afters of similar cases"
        ]
      },
      {
        "t": "h2",
        "x": "Your plan"
      },
      {
        "t": "p",
        "x": "You'll leave knowing what's causing your concern, what treatment options make sense, what recovery looks like and what it costs. If the answer is \"you don't need surgery yet,\" you'll hear that too."
      },
      {
        "t": "h2",
        "x": "Book yours"
      },
      {
        "t": "p",
        "x": "Call (919) 929-6006. In-office and virtual consults are available."
      }
    ]
  },
  {
    "slug": "how-to-read-before-and-after-photos",
    "title": "How to Read Before and After Photos",
    "description": "Before and after photos can tell you a lot about a surgeon. Here's what to look for when you compare surgeons.",
    "date": "2026-12-20",
    "blocks": [
      {
        "t": "p",
        "x": "Before and after photos are the most useful thing you can look at when choosing a surgeon. They're also easy to misread. Here's what to look for."
      },
      {
        "t": "h2",
        "x": "Same lighting, same angle"
      },
      {
        "t": "p",
        "x": "A good comparison shows the same face, same lighting, same angle and same expression. If the after photo is brighter, tilted or smiling, it's hard to judge the actual result."
      },
      {
        "t": "h2",
        "x": "Look at the whole face"
      },
      {
        "t": "p",
        "x": "Eyelid surgery should look natural from across the room. Check whether the eye shape stayed the same and whether the person still looks like themselves."
      },
      {
        "t": "h2",
        "x": "Look for range"
      },
      {
        "t": "p",
        "x": "One great photo doesn't tell you much. A gallery with different ages, skin types and starting points does."
      },
      {
        "t": "h2",
        "x": "Ask about timing"
      },
      {
        "t": "p",
        "x": "Results keep changing for months. Ask how long after surgery each photo was taken."
      },
      {
        "t": "p",
        "x": "See the full gallery or book at (919) 929-6006."
      }
    ]
  },
  {
    "slug": "natural-non-surgical-results-at-jiya",
    "title": "Natural Results on the Non-Surgical Side of JIYA",
    "description": "JIYA's non-surgical team focuses on natural, conservative results. Here's how that works.",
    "date": "2026-12-21",
    "blocks": [
      {
        "t": "p",
        "x": "Not everyone who walks into JIYA needs surgery. A lot of them don't. That's why JIYA has a full non-surgical side."
      },
      {
        "t": "h2",
        "x": "The same philosophy, different tools"
      },
      {
        "t": "p",
        "x": "The conservative approach Dr. Jindal uses in surgery carries over here. The goal is to look refreshed, not \"done.\" That usually means starting with less and building slowly."
      },
      {
        "t": "h2",
        "x": "Not sure if you need surgery?"
      },
      {
        "t": "p",
        "x": "Start with a consult. If a non-surgical option will get you where you want to be, that's where we'll start."
      },
      {
        "t": "p",
        "x": "Call (919) 929-6006."
      }
    ]
  },
    {
      "slug": "heavy-upper-lids-is-it-your-eyelids-or-your-brows",
      "title": "Heavy Upper Lids: Is It Your Eyelids or Your Brows?",
      "description": "Heavy, tired-looking upper lids can come from extra eyelid skin, a lower brow, or both. Here's how JIYA figures out which one is really causing it.",
      "date": "2026-12-24",
      "blocks": [
        {
          "t": "p",
          "x": "A lot of patients come in asking for upper eyelid surgery. Sometimes that's exactly what they need. Sometimes the real issue sits a little higher, in the brow."
        },
        {
          "t": "h2",
          "x": "Two different causes, one similar look"
        },
        {
          "t": "p",
          "x": "As we age, the skin of the upper eyelid stretches and can fold over the lash line. That's what upper blepharoplasty treats. But brows also drop over time, and a lower brow pushes skin down onto the eyelid. In the mirror, both look like heavy lids."
        },
        {
          "t": "h2",
          "x": "Why the difference matters"
        },
        {
          "t": "p",
          "x": "If the brow is the main cause and only eyelid skin is removed, the result can look tight or unnatural, and the heavy look can come back. If the eyelid is the main cause, a brow lift adds surgery you don't need."
        },
        {
          "t": "h2",
          "x": "How we check"
        },
        {
          "t": "ul",
          "items": [
            "Where your brow sits at rest compared to the bony brow ridge",
            "How much extra skin there is with your brow in its natural position",
            "Whether you're raising your brows all day to see better (a common sign)",
            "Your eyelid crease, lash line and how your eyelids open and close"
          ]
        },
        {
          "t": "p",
          "x": "Because Dr. Jindal is an ophthalmologist, the exam also looks at the eye itself, so the plan protects how your eyes work, not just how they look."
        },
        {
          "t": "h2",
          "x": "The honest answer"
        },
        {
          "t": "p",
          "x": "Some patients need eyelid surgery, some need a brow procedure, some need both and some need neither yet. You'll hear which one fits you and why."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book a consultation at JIYA."
        }
      ]
    },
    {
      "slug": "under-eye-bags-vs-dark-circles-what-surgery-can-and-cant-change",
      "title": "Under-Eye Bags vs. Dark Circles: What Surgery Can and Can't Change",
      "description": "Under-eye bags and dark circles are different problems. Here's what lower eyelid surgery can improve, and what it won't.",
      "date": "2026-12-25",
      "blocks": [
        {
          "t": "p",
          "x": "\"I look tired all the time\" is one of the most common things we hear. Usually the patient is pointing at the area under the eyes. But that area can look tired for very different reasons."
        },
        {
          "t": "h2",
          "x": "Under-eye bags"
        },
        {
          "t": "p",
          "x": "Bags are usually fat that has pushed forward under the lower eyelid as the tissues holding it in place weaken. This is what lower blepharoplasty is designed to treat. The fat can be removed or repositioned to smooth the transition from the lid to the cheek."
        },
        {
          "t": "h2",
          "x": "Dark circles"
        },
        {
          "t": "p",
          "x": "Dark circles can come from skin color, thin skin that shows the blood vessels underneath, or shadows cast by a hollow or a bag. Surgery can help when the darkness is mostly shadow. It won't change pigment in the skin."
        },
        {
          "t": "h2",
          "x": "Hollows"
        },
        {
          "t": "p",
          "x": "Some people have the opposite problem: volume loss that creates a sunken look. Removing tissue would make that worse. These patients may do better with a non-surgical approach."
        },
        {
          "t": "h2",
          "x": "What to expect at your consult"
        },
        {
          "t": "p",
          "x": "We look at your lower lids in different lighting and angles, check eyelid tone and support, and talk about what's actually causing the tired look. Then you get a plan that matches the cause, even if that means less surgery or none at all."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book a consultation at JIYA."
        }
      ]
    },
    {
      "slug": "eyelid-surgery-for-men",
      "title": "Eyelid Surgery for Men",
      "description": "More men are getting eyelid surgery to look less tired. Here's what's different about planning blepharoplasty for men at JIYA.",
      "date": "2026-12-26",
      "blocks": [
        {
          "t": "p",
          "x": "Men make up a growing share of eyelid surgery patients. Most of them say the same thing: they don't want to look \"done.\" They just want to stop looking tired or angry when they're not."
        },
        {
          "t": "h2",
          "x": "Why men consider it"
        },
        {
          "t": "ul",
          "items": [
            "Heavy upper lids that make them look worn out",
            "Under-eye bags that don't go away with sleep",
            "Excess eyelid skin that starts to get in the way of their vision"
          ]
        },
        {
          "t": "h2",
          "x": "Planning is different"
        },
        {
          "t": "p",
          "x": "Male eyelids and brows have a different shape. Men usually have a lower, flatter brow and a less defined upper eyelid crease. Surgery that ignores that can look feminizing or overdone."
        },
        {
          "t": "p",
          "x": "The goal is to keep your eyes looking like yours. That usually means removing less, keeping a natural crease and keeping the brow where it belongs."
        },
        {
          "t": "h2",
          "x": "Recovery and work"
        },
        {
          "t": "p",
          "x": "Most patients plan for about a week of visible swelling and bruising before they feel comfortable in public. Many go back to desk work sooner. Heavy lifting and hard workouts wait a little longer. We'll give you a timeline based on your procedure."
        },
        {
          "t": "h2",
          "x": "Start with a conversation"
        },
        {
          "t": "p",
          "x": "A consult at JIYA is one-on-one with your surgeon. You'll hear what will help, what won't and what your recovery will actually look like."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book."
        }
      ]
    },
    {
      "slug": "getting-ready-for-eyelid-surgery-your-two-week-checklist",
      "title": "Getting Ready for Eyelid Surgery: Your Two-Week Checklist",
      "description": "A simple checklist for the two weeks before eyelid surgery at JIYA, so your surgery day and recovery go smoothly.",
      "date": "2026-12-27",
      "blocks": [
        {
          "t": "p",
          "x": "A smooth recovery starts before surgery day. Here's what we ask patients to think about in the two weeks leading up to eyelid surgery. Your surgical team will give you instructions specific to you, and those always come first."
        },
        {
          "t": "h2",
          "x": "Two weeks out"
        },
        {
          "t": "ul",
          "items": [
            "Review all of your medications and supplements with our team, including anything that can increase bleeding",
            "Stop smoking or vaping, since it slows healing",
            "Plan your time off work and social calendar around the first week of swelling"
          ]
        },
        {
          "t": "h2",
          "x": "One week out"
        },
        {
          "t": "ul",
          "items": [
            "Line up a ride home on surgery day",
            "Stock up on clean washcloths or gel packs for cold compresses",
            "Pick up any prescriptions ahead of time",
            "Set up a comfortable spot to rest with your head elevated"
          ]
        },
        {
          "t": "h2",
          "x": "The day before"
        },
        {
          "t": "ul",
          "items": [
            "Follow any eating and drinking instructions you were given",
            "Skip eye makeup, lotions and contact lenses",
            "Lay out loose clothes that button or zip so nothing goes over your head"
          ]
        },
        {
          "t": "h2",
          "x": "Questions are part of the plan"
        },
        {
          "t": "p",
          "x": "If anything is unclear, call us. We'd much rather answer a question before surgery than have you guessing during recovery."
        },
        {
          "t": "p",
          "x": "JIYA: (919) 929-6006."
        }
      ]
    },
    {
      "slug": "awake-or-asleep-anesthesia-for-eyelid-surgery",
      "title": "Awake or Asleep? Anesthesia for Eyelid Surgery",
      "description": "Many eyelid procedures at JIYA can be done under local anesthesia. Here's how anesthesia options work for upper and lower blepharoplasty.",
      "date": "2026-12-28",
      "blocks": [
        {
          "t": "p",
          "x": "One of the first questions patients ask about eyelid surgery is whether they'll be awake. The answer depends on the procedure and on you."
        },
        {
          "t": "h2",
          "x": "Upper eyelid surgery"
        },
        {
          "t": "p",
          "x": "Upper blepharoplasty is typically performed under local anesthesia. The area is numbed so you don't feel pain, and many patients are surprised by how comfortable it is. Being awake also lets you go home quickly, without the grogginess of deeper sedation."
        },
        {
          "t": "h2",
          "x": "Lower eyelid surgery"
        },
        {
          "t": "p",
          "x": "Lower blepharoplasty is often more involved, and some patients do better with IV sedation (sometimes called twilight). You're relaxed and comfortable, but it's lighter than full general anesthesia."
        },
        {
          "t": "h2",
          "x": "What decides it"
        },
        {
          "t": "ul",
          "items": [
            "Which procedure you're having and how extensive it is",
            "Your health history and medications",
            "Your comfort level and anxiety about being awake"
          ]
        },
        {
          "t": "h2",
          "x": "Surgery in our own suites"
        },
        {
          "t": "p",
          "x": "Procedures at JIYA are done in our in-office surgical suites, not a hospital. That means a smaller, calmer setting and a team you've already met."
        },
        {
          "t": "p",
          "x": "We'll walk through anesthesia options at your consultation so there are no surprises. Call (919) 929-6006 to book."
        }
      ]
    },
    {
      "slug": "swelling-bruising-and-asymmetry-whats-normal-while-you-heal",
      "title": "Swelling, Bruising and Asymmetry: What's Normal While You Heal",
      "description": "Healing after eyelid surgery isn't a straight line. Here's what's normal in the weeks after blepharoplasty and when to call JIYA.",
      "date": "2026-12-29",
      "blocks": [
        {
          "t": "p",
          "x": "The first few weeks after eyelid surgery can test your patience. Healing isn't a straight line, and it's normal for your eyes to look different from day to day."
        },
        {
          "t": "h2",
          "x": "Swelling"
        },
        {
          "t": "p",
          "x": "Swelling usually peaks in the first few days and then comes down steadily. Most of it is gone within a couple of weeks, but small amounts can linger for a few months, especially in the morning."
        },
        {
          "t": "h2",
          "x": "Bruising"
        },
        {
          "t": "p",
          "x": "Bruising often shifts color from purple to green to yellow as it fades. It can travel down onto the cheeks. That's gravity, not a problem."
        },
        {
          "t": "h2",
          "x": "One side looks different"
        },
        {
          "t": "p",
          "x": "It's very common for one eye to swell more than the other early on. Everyone's two sides heal at slightly different speeds. We judge results once the swelling has settled, not in the first weeks."
        },
        {
          "t": "h2",
          "x": "When to call us right away"
        },
        {
          "t": "ul",
          "items": [
            "Sudden or severe pain",
            "Changes in your vision",
            "Swelling that rapidly gets worse on one side",
            "Fever or signs of infection"
          ]
        },
        {
          "t": "p",
          "x": "Your follow-up visits are there to check your healing and answer questions. If something worries you between visits, call. That's what we're here for."
        },
        {
          "t": "p",
          "x": "JIYA: (919) 929-6006."
        }
      ]
    },
    {
      "slug": "coming-from-out-of-town-for-eyelid-surgery",
      "title": "Coming From Out of Town for Eyelid Surgery",
      "description": "Patients fly in to JIYA in Raleigh for eyelid surgery. Here's how to plan travel, timing and follow-up when you're coming from out of town.",
      "date": "2026-12-30",
      "blocks": [
        {
          "t": "p",
          "x": "Some of our eyelid surgery patients don't live in the Triangle. They travel because they want a surgeon who understands the eye itself. If that's you, here's how to plan."
        },
        {
          "t": "h2",
          "x": "Getting here"
        },
        {
          "t": "p",
          "x": "JIYA is in Brier Creek, less than 15 minutes from Raleigh-Durham International Airport. RDU has nonstop flights to dozens of cities, so getting here is often easier than people expect."
        },
        {
          "t": "h2",
          "x": "Start with a virtual consult"
        },
        {
          "t": "p",
          "x": "A virtual consultation lets you meet your surgeon, share photos and get a plan before you book any travel."
        },
        {
          "t": "h2",
          "x": "How long to stay"
        },
        {
          "t": "p",
          "x": "Most out-of-town patients plan to stay nearby for several days after surgery so they can rest and make their first follow-up visit. We'll tell you exactly how long based on your procedure."
        },
        {
          "t": "h2",
          "x": "Flying home"
        },
        {
          "t": "p",
          "x": "Ask us before you book your return flight. We'll give you guidance on timing, plus what to pack for the trip home and how to handle follow-up once you're back."
        },
        {
          "t": "h2",
          "x": "Bring a companion"
        },
        {
          "t": "p",
          "x": "You'll need someone to get you from surgery back to where you're staying, and having help for the first day or two makes recovery much easier."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to schedule a virtual or in-person consultation."
        }
      ]
    },
    {
      "slug": "not-ready-for-surgery-non-surgical-ways-to-refresh-tired-eyes",
      "title": "Not Ready for Surgery? Non-Surgical Ways to Refresh Tired Eyes",
      "description": "Not everyone is ready for eyelid surgery. Here are non-surgical options at JIYA that can help skin around the eyes look fresher.",
      "date": "2026-12-31",
      "blocks": [
        {
          "t": "p",
          "x": "Not everyone who comes to JIYA needs surgery, and not everyone wants it yet. For some patients, the right first step is a non-surgical treatment."
        },
        {
          "t": "h2",
          "x": "What non-surgical treatments can do"
        },
        {
          "t": "p",
          "x": "They can improve skin texture, tone and brightness, and help skin look healthier and more rested. They don't remove excess eyelid skin or under-eye bags. If that's the main concern, surgery is usually the more honest answer."
        },
        {
          "t": "h2",
          "x": "Options at JIYA"
        },
        {
          "t": "ul",
          "items": [
            "PRX facial: a no-needle treatment for skin texture and glow with little to no downtime",
            "Medical-grade skincare matched to your skin",
            "Other non-surgical treatments from our aesthetics menu, chosen at your consult"
          ]
        },
        {
          "t": "h2",
          "x": "Who it's a good fit for"
        },
        {
          "t": "p",
          "x": "Non-surgical care often works well for people in their 30s and 40s who are starting to notice changes, and for surgical patients who want to keep their skin in good shape after healing."
        },
        {
          "t": "h2",
          "x": "Start with an honest assessment"
        },
        {
          "t": "p",
          "x": "Because our team includes eyelid surgeons, we can tell you whether a non-surgical treatment will actually get you where you want to go, or whether you'd be spending money on something that can't."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book."
        }
      ]
    },
    {
      "slug": "how-your-eyelids-brows-and-face-work-together",
      "title": "How Your Eyelids, Brows and Face Work Together",
      "description": "Eyelids don't age alone. Here's why JIYA looks at your brows and face when planning eyelid surgery.",
      "date": "2027-01-01",
      "blocks": [
        {
          "t": "p",
          "x": "When you look in the mirror, you might zero in on one thing, like heavy lids or under-eye bags. But your eyes sit in the middle of your face, and the areas around them change too."
        },
        {
          "t": "h2",
          "x": "The brow"
        },
        {
          "t": "p",
          "x": "A lower brow can crowd the upper eyelid. Treating only the eyelid when the brow is the main issue can lead to a result that doesn't look natural."
        },
        {
          "t": "h2",
          "x": "The cheek"
        },
        {
          "t": "p",
          "x": "As the cheek loses volume and moves down, the junction between the lower eyelid and cheek becomes more visible. That can make under-eye bags look worse than they are."
        },
        {
          "t": "h2",
          "x": "Why we look at the whole picture"
        },
        {
          "t": "p",
          "x": "Dr. Jindal's fellowship training covers the eyelids, the brows and the face. That training is why your consult looks beyond the one spot you came in about. It doesn't mean you'll be told you need everything. Often it means the opposite: finding the one change that makes the biggest difference."
        },
        {
          "t": "h2",
          "x": "A plan that fits you"
        },
        {
          "t": "p",
          "x": "Some patients only need eyelid surgery. Some get more from combining procedures. Some are best served by waiting. The goal is to look like yourself, rested."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book a consultation at JIYA."
        }
      ]
    },
    {
      "slug": "what-natural-looking-eyelid-surgery-actually-means",
      "title": "What Natural-Looking Eyelid Surgery Actually Means",
      "description": "Everyone wants eyelid surgery that looks natural. Here's what that means in practice and how JIYA plans for it.",
      "date": "2027-01-02",
      "blocks": [
        {
          "t": "p",
          "x": "Almost every patient says it at their consult: \"I want it to look natural.\" Here's what that looks like in practice."
        },
        {
          "t": "h2",
          "x": "You still look like you"
        },
        {
          "t": "p",
          "x": "Your friends should notice you look rested, not that you had surgery. The shape of your eyes, your eyelid crease and your expressions stay yours."
        },
        {
          "t": "h2",
          "x": "Taking out the right amount"
        },
        {
          "t": "p",
          "x": "Removing too much skin or fat is one of the main reasons eyelid surgery looks overdone or hollow. A careful plan removes what's needed and leaves the rest."
        },
        {
          "t": "h2",
          "x": "Respecting your anatomy"
        },
        {
          "t": "p",
          "x": "Everyone's eyes are a little uneven, and everyone's crease sits in a slightly different place. Natural results work with that, rather than forcing every face into the same shape."
        },
        {
          "t": "h2",
          "x": "Protecting how your eyes work"
        },
        {
          "t": "p",
          "x": "Eyelids protect the eye and keep it moist. As an ophthalmologist, Dr. Jindal plans surgery with eye comfort and function in mind, so your eyes feel good, not just look good."
        },
        {
          "t": "h2",
          "x": "See real results"
        },
        {
          "t": "p",
          "x": "At your consultation, ask to see before and after photos of patients with eyes like yours. They'll tell you more than any description can."
        },
        {
          "t": "p",
          "x": "Call (919) 929-6006 to book."
        }
      ]
    },
 {
  "slug": "ptosis-repair-or-upper-blepharoplasty",
  "title": "Ptosis Repair or Upper Blepharoplasty?",
  "description": "Some heavy upper lids come from a weak eyelid muscle, not just extra skin. Here's how ptosis repair and blepharoplasty work together at JIYA.",
  "date": "2027-01-03",
  "blocks": [
   {
    "t": "p",
    "x": "Some patients come in asking for upper eyelid surgery and find out that extra skin is only part of the story. The eyelid itself is sitting low. That's called ptosis, and removing skin won't correct it."
   },
   {
    "t": "h2",
    "x": "Two different problems"
   },
   {
    "t": "p",
    "x": "Upper blepharoplasty removes extra skin that folds over the eyelid. Ptosis repair tightens the small muscle that lifts the lid. Some patients need one, some need the other and some need both."
   },
   {
    "t": "h2",
    "x": "How we check"
   },
   {
    "t": "ul",
    "items": [
     "Where the edge of your lid sits compared to your pupil",
     "How well the muscle lifts the lid",
     "Whether one side is lower than the other"
    ]
   },
   {
    "t": "h2",
    "x": "Treating both together"
   },
   {
    "t": "p",
    "x": "When a patient has both, ptosis repair and blepharoplasty can often be done in the same surgery, with one recovery. Because Dr. Jindal is an ophthalmologist, the plan also looks at how your eyes close and how they feel, not just how they look."
   },
   {
    "t": "h2",
    "x": "When it isn't cosmetic"
   },
   {
    "t": "p",
    "x": "A lid that droops suddenly should be checked right away, especially with double vision, a severe headache or one pupil larger than the other. That's a reason to go to the emergency room, not to book a consult."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "under-eye-fat-why-we-dont-always-remove-it",
  "title": "Under-Eye Fat: Why We Don't Always Remove It",
  "description": "Lower eyelid surgery isn't only about taking fat out. Here's how JIYA decides whether to remove, reposition or add volume under the eyes.",
  "date": "2027-01-04",
  "blocks": [
   {
    "t": "p",
    "x": "Most people assume lower eyelid surgery means taking fat out. Sometimes it does. But removing too much is one of the reasons an under-eye area can end up looking hollow."
   },
   {
    "t": "h2",
    "x": "Removing fat"
   },
   {
    "t": "p",
    "x": "When there's extra fat pushing forward under the lid, a conservative amount can be removed. The goal is a smooth lower lid, not an empty one."
   },
   {
    "t": "h2",
    "x": "Repositioning fat"
   },
   {
    "t": "p",
    "x": "Some patients have a bag with a hollow right below it. In those cases, the fat can often be moved into the hollow instead of removed. That smooths the transition from the lid to the cheek."
   },
   {
    "t": "h2",
    "x": "Adding volume"
   },
   {
    "t": "p",
    "x": "Other patients don't have much of a bag. They've lost volume. Fat grafting uses a small amount of your own fat to restore it, and it can be combined with lower eyelid surgery. Not all of the grafted fat survives, so we talk about what to expect ahead of time."
   },
   {
    "t": "h2",
    "x": "How we decide"
   },
   {
    "t": "p",
    "x": "We look at your lower lids from different angles, check how well they're supported and talk about what bothers you. Then you get a plan that matches the cause."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "where-are-the-scars-after-eyelid-surgery",
  "title": "Where Are the Scars After Eyelid Surgery?",
  "description": "Eyelid surgery does leave scars, but they're placed where they're hard to see. Here's where the incisions go and how they heal.",
  "date": "2027-01-05",
  "blocks": [
   {
    "t": "p",
    "x": "It's one of the first things patients ask, and it's a fair question. Eyelid surgery does leave scars, but they're placed where they're hard to see."
   },
   {
    "t": "h2",
    "x": "Upper eyelids"
   },
   {
    "t": "p",
    "x": "The incision usually sits in the natural crease of the upper lid. When your eyes are open, the crease hides it."
   },
   {
    "t": "h2",
    "x": "Lower eyelids"
   },
   {
    "t": "p",
    "x": "When the main issue is fat, the incision can often be made inside the lower lid, which leaves no visible scar on the skin. When skin needs to be tightened or removed, the incision usually sits just below the lash line."
   },
   {
    "t": "h2",
    "x": "How they heal"
   },
   {
    "t": "p",
    "x": "Expect the incision line to look pink at first. It usually fades over several months. Eyelid skin is thin and tends to heal well, but everyone heals a little differently."
   },
   {
    "t": "h2",
    "x": "How you can help"
   },
   {
    "t": "ul",
    "items": [
     "Follow your care instructions, especially in the first two weeks",
     "Protect the area from the sun",
     "Don't smoke, since it slows healing",
     "Tell us before surgery if you've ever had a raised or thick scar"
    ]
   },
   {
    "t": "p",
    "x": "At your consultation, ask to see before and after photos so you can look at the incision area for yourself."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book."
   }
  ]
 },
 {
  "slug": "what-is-ziplyft",
  "title": "What Is Ziplyft?",
  "description": "Ziplyft removes extra upper eyelid skin in the office, without a scalpel or stitches. Here's how it works and who it's a good fit for.",
  "date": "2027-01-06",
  "blocks": [
   {
    "t": "p",
    "x": "Ziplyft is an in-office treatment for extra upper eyelid skin. It's a different option from traditional upper eyelid surgery, and it works well for a specific kind of patient."
   },
   {
    "t": "h2",
    "x": "How it works"
   },
   {
    "t": "p",
    "x": "Your surgeon marks the skin to be removed. The device compresses that skin, then a guarded blade removes it. The incision is closed with a skin adhesive instead of stitches."
   },
   {
    "t": "h2",
    "x": "What to expect"
   },
   {
    "t": "p",
    "x": "Ziplyft is done under local anesthesia and takes about 10 minutes per eye. Because of the compression, bruising and swelling are usually lighter than with traditional surgery. Most patients return to normal activities within a week."
   },
   {
    "t": "h2",
    "x": "Who it's a good fit for"
   },
   {
    "t": "p",
    "x": "It's designed for people whose main concern is extra upper eyelid skin. It isn't the right choice for everyone. A low eyelid from a weak muscle, a heavy brow or under-eye bags all need a different approach."
   },
   {
    "t": "h2",
    "x": "Finding out which one fits"
   },
   {
    "t": "p",
    "x": "At your consult, we'll look at what's actually causing the heaviness. If Ziplyft makes sense, we'll tell you. If traditional surgery would give you a better result, you'll hear that too."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to ask about Ziplyft at JIYA."
   }
  ]
 },
 {
  "slug": "what-to-know-about-an-endoscopic-brow-lift",
  "title": "What to Know About an Endoscopic Brow Lift",
  "description": "A low brow can make your eyes look heavy or tired. Here's how an endoscopic brow lift works and when JIYA recommends one.",
  "date": "2027-01-07",
  "blocks": [
   {
    "t": "p",
    "x": "When people think of a brow lift, they usually think of the forehead. For many of our patients, it's really about the eyes."
   },
   {
    "t": "h2",
    "x": "What endoscopic means"
   },
   {
    "t": "p",
    "x": "Instead of one long incision, the surgeon works through a few small ones hidden in the hairline, using a tiny camera. The brow is lifted and set in a more natural position."
   },
   {
    "t": "h2",
    "x": "Who it's a good fit for"
   },
   {
    "t": "p",
    "x": "A brow lift can help when a low brow is pushing skin down onto the upper eyelid. Some patients only need the brow treated. Others have extra eyelid skin too and do better with both."
   },
   {
    "t": "h2",
    "x": "Keeping it natural"
   },
   {
    "t": "p",
    "x": "A brow that's lifted too high looks surprised. The goal is to put it back where it used to be. Men and women usually have different brow shapes, and the plan should respect that."
   },
   {
    "t": "h2",
    "x": "Recovery"
   },
   {
    "t": "p",
    "x": "Expect swelling, some tightness and possibly some numbness near the hairline while you heal. We'll go over your timeline and anesthesia options at your consult."
   },
   {
    "t": "p",
    "x": "If you're not sure whether it's your brows or your eyelids, that's exactly what a consultation is for."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "what-laser-resurfacing-can-do-around-the-eyes",
  "title": "What Laser Resurfacing Can Do Around the Eyes",
  "description": "Laser resurfacing treats the skin itself, not bags or heavy lids. Here's what it can improve around the eyes and what recovery is like.",
  "date": "2027-01-08",
  "blocks": [
   {
    "t": "p",
    "x": "Eyelid surgery can remove skin, move fat or lift a lid. It doesn't change the quality of the skin itself. That's where laser resurfacing can help."
   },
   {
    "t": "h2",
    "x": "What it can improve"
   },
   {
    "t": "ul",
    "items": [
     "Fine lines and crepey skin under the eyes",
     "Uneven texture",
     "Some sun damage"
    ]
   },
   {
    "t": "h2",
    "x": "What it can't do"
   },
   {
    "t": "p",
    "x": "Laser won't remove under-eye bags or lift a heavy upper lid. If that's your main concern, surgery is usually the more honest answer."
   },
   {
    "t": "h2",
    "x": "Why it's often combined with surgery"
   },
   {
    "t": "p",
    "x": "Many lower eyelid patients have two things going on: a bag and wrinkled skin. Surgery treats the first and laser treats the second. Doing them together can mean one recovery instead of two."
   },
   {
    "t": "h2",
    "x": "What recovery looks like"
   },
   {
    "t": "p",
    "x": "Your skin will usually be red and may peel, a lot like a sunburn. How long that lasts depends on how deep the treatment goes. Sun protection is a must while you heal."
   },
   {
    "t": "p",
    "x": "Laser isn't right for every skin type. Darker skin has a higher chance of color changes, so tell us about your skin history, any cold sores and any acne medication you've taken."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "festoons-vs-under-eye-bags-whats-the-difference",
  "title": "Festoons vs. Under-Eye Bags: What's the Difference?",
  "description": "Puffiness that sits on the upper cheek may be a festoon, not an eye bag. Here's the difference and why it changes the treatment.",
  "date": "2027-01-09",
  "blocks": [
   {
    "t": "p",
    "x": "Some patients come in about under-eye bags, and when we look closely, the puffiness isn't on the eyelid. It's on the upper cheek. That's called a festoon, and it needs a different plan."
   },
   {
    "t": "h2",
    "x": "Under-eye bags"
   },
   {
    "t": "p",
    "x": "Bags are usually fat pushing forward in the lower eyelid. They sit above the bony rim under your eye."
   },
   {
    "t": "h2",
    "x": "Festoons"
   },
   {
    "t": "p",
    "x": "Festoons are areas of swollen or loose tissue that sit lower, where the eyelid meets the cheek. They often change from day to day, and many patients notice they're worse in the morning."
   },
   {
    "t": "h2",
    "x": "Why the difference matters"
   },
   {
    "t": "p",
    "x": "Standard lower eyelid surgery treats bags. It doesn't reliably treat festoons. If you have both, it's important to know that before surgery so you know what to expect afterward."
   },
   {
    "t": "h2",
    "x": "How they're treated"
   },
   {
    "t": "p",
    "x": "Festoons are one of the harder problems to treat around the eyes. Options can include laser resurfacing or a more extended surgical approach, and some patients need more than one treatment. The realistic goal is improvement, not perfection."
   },
   {
    "t": "p",
    "x": "Bring a few photos taken at different times of day to your consult. They help us see what's really going on."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "is-there-a-right-age-for-eyelid-surgery",
  "title": "Is There a Right Age for Eyelid Surgery?",
  "description": "There's no perfect age for eyelid surgery. Here's what tends to bother patients at each stage and how JIYA thinks about timing.",
  "date": "2027-01-10",
  "blocks": [
   {
    "t": "p",
    "x": "\"Am I too young for this?\" and \"Did I wait too long?\" are both questions we hear often. There's no perfect age. What matters is what's going on with your eyelids and how healthy your eyes are."
   },
   {
    "t": "h2",
    "x": "In your 30s and 40s"
   },
   {
    "t": "p",
    "x": "Under-eye bags at this age often run in the family. Upper lids may start to fold over in your 40s. Some patients are ready for surgery, and others do well with non-surgical treatments for a while."
   },
   {
    "t": "h2",
    "x": "In your 50s"
   },
   {
    "t": "p",
    "x": "Extra skin, bags and a lower brow often show up together. This is a good time to look at the whole eye area and find the one change that would make the biggest difference."
   },
   {
    "t": "h2",
    "x": "In your 60s and beyond"
   },
   {
    "t": "p",
    "x": "Heavy lids can start to block your side vision. Healthy patients in their 70s and older have eyelid surgery too. We look closely at dry eye, medications and your overall health first."
   },
   {
    "t": "h2",
    "x": "At any age"
   },
   {
    "t": "p",
    "x": "Good candidates are in good health, have realistic expectations and are doing it for themselves. If you don't need surgery yet, we'll tell you."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "how-long-does-eyelid-surgery-last",
  "title": "How Long Does Eyelid Surgery Last?",
  "description": "Eyelid surgery results are long lasting, but your eyes keep aging. Here's what to expect over the years after blepharoplasty.",
  "date": "2027-01-11",
  "blocks": [
   {
    "t": "p",
    "x": "Before any procedure, it makes sense to ask how long the result will last. With eyelid surgery, the answer is usually years. But it doesn't stop the aging process."
   },
   {
    "t": "h2",
    "x": "Upper eyelids"
   },
   {
    "t": "p",
    "x": "The skin that's removed doesn't grow back, but the remaining skin keeps aging and your brows can drop over time. Many patients enjoy their result for a decade or longer. Some eventually want a touch-up and some never do."
   },
   {
    "t": "h2",
    "x": "Lower eyelids"
   },
   {
    "t": "p",
    "x": "When fat is removed or repositioned, bags often don't come back in a noticeable way. Your skin and the volume around your eyes will still change with age."
   },
   {
    "t": "h2",
    "x": "What helps your result last"
   },
   {
    "t": "ul",
    "items": [
     "Wear sunglasses and sunscreen",
     "Don't smoke",
     "Avoid rubbing your eyes",
     "Keep up with good skincare"
    ]
   },
   {
    "t": "h2",
    "x": "Should you wait?"
   },
   {
    "t": "p",
    "x": "Some patients ask if they should hold off so they only have surgery once. We don't recommend picking a date that way. The right time is when it bothers you enough to do something about it and your eyes are healthy enough for surgery."
   },
   {
    "t": "p",
    "x": "Call (919) 929-6006 to book a consultation at JIYA."
   }
  ]
 },
 {
  "slug": "contacts-glasses-and-makeup-after-eyelid-surgery",
  "title": "Contacts, Glasses and Makeup After Eyelid Surgery",
  "description": "When can you wear contacts, glasses and makeup after eyelid surgery? Here's what to expect in the first weeks after blepharoplasty.",
  "date": "2027-01-12",
  "blocks": [
   {
    "t": "p",
    "x": "Once surgery is scheduled, the everyday questions start. Here's what most patients can expect. Your surgeon's instructions always come first."
   },
   {
    "t": "h2",
    "x": "Glasses"
   },
   {
    "t": "p",
    "x": "You can usually wear glasses right away, as long as they don't press on your incisions. Make sure your prescription is current before surgery, since you'll be relying on them."
   },
   {
    "t": "h2",
    "x": "Contacts"
   },
   {
    "t": "p",
    "x": "Plan to skip contacts for at least the first week or two. Putting them in pulls on your eyelids, and your eyes may feel drier than normal while you heal."
   },
   {
    "t": "h2",
    "x": "Eye makeup"
   },
   {
    "t": "p",
    "x": "Most patients wait about two weeks, until the incisions have closed and any stitches are out. When you're cleared to start again:"
   },
   {
    "t": "ul",
    "items": [
     "Use new mascara and eyeliner, since old products can carry bacteria",
     "Take makeup off gently, without tugging",
     "Stop if anything stings or turns red"
    ]
   },
   {
    "t": "h2",
    "x": "Lash extensions"
   },
   {
    "t": "p",
    "x": "Have them removed before surgery, and wait until you're fully healed and cleared by us before getting them again."
   },
   {
    "t": "p",
    "x": "If you have a wedding, a trip or another event coming up, tell us the date at your consult. We'll help you plan around it."
   },
   {
    "t": "p",
    "x": "JIYA: (919) 929-6006."
   }
  ]
 }
];

/** Publish moment for a post: 6:00am Eastern on its date. */
export function publishTime(post: BlogPost): Date {
  return new Date(`${post.date}T06:00:00-05:00`);
}

export function isPublished(post: BlogPost, now: Date = new Date()): boolean {
  return publishTime(post).getTime() <= now.getTime();
}

/** Published posts, newest first. */
export function getPublishedPosts(now: Date = new Date()): BlogPost[] {
  return posts
    .filter((p) => isPublished(p, now))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T12:00:00-05:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });
}

/** Rough reading time in minutes. */
export function readingTime(post: BlogPost): number {
  const words = post.blocks
    .map((b) => (b.t === "ul" ? b.items.join(" ") : b.x))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
