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
