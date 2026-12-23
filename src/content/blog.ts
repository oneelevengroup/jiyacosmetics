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
    "description": "JIYA's non-surgical team, led by Katie Gambino, PA-C, focuses on natural, conservative results. Here's how that works.",
    "date": "2026-12-21",
    "blocks": [
      {
        "t": "p",
        "x": "Not everyone who walks into JIYA needs surgery. A lot of them don't. That's why JIYA has a full non-surgical side."
      },
      {
        "t": "h2",
        "x": "Meet Katie Gambino, PA-C"
      },
      {
        "t": "p",
        "x": "Katie is Dr. Jindal's physician associate. She works beside surgical patients at every stage and leads natural, conservative facial rejuvenation on the non-surgical side."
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
