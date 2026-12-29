// Public Lead Rescue copy and pricing. Used by the services page and the site assistant.

const AUDIT_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSdZbdNsUgJ_oM60jHLssIhaLX-0yU4QXkAeXkwrxy0qPPr0gQ/viewform";

const mailto = (subject: string, fields: string[]) =>
  `mailto:hicksdigital.dev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    fields.map((field) => `${field}: `).join("\n")
  )}`;

const leadFields = [
  "Name",
  "Business name",
  "City",
  "Trade",
  "Best phone number",
  "Calls a month",
  "Average job value",
  "Who answers the phone now",
];

export const links = {
  audit: AUDIT_FORM,
  demo: mailto("Lead Rescue demo", leadFields),
  fit: mailto("Does Lead Rescue fit my shop?", leadFields),
};

export const hero = {
  eyebrow: "Lead Rescue for North Carolina trades",
  headline: "You cannot answer the phone and do the job at the same time.",
  subhead:
    "I am Daylen Hicks, a computer science student at NC A&T in Greensboro and founder of Hicks Digital. Lead Rescue texts your missed caller back fast in your business name and alerts you, so a busy day or closed office does not automatically send that customer to the next shop.",
  note: "Keep your number. Keep answering when you can. This only steps in when you miss a call or after hours.",
};

export const problem = {
  heading: "Voicemail is not a front desk.",
  paragraphs: [
    "A homeowner with no heat, a leak, or a panel problem usually wants help now. If your team is on a job, driving, at lunch, or closed for the weekend, that caller may not leave a message. They may call the next business that answers.",
    "Lead Rescue gives that caller a quick reply and gives you a chance to call back before the job is gone. It will not save every call. Some people ignore texts. Some already found help. We measure rescued conversations honestly every week so you can see if it is working for your shop.",
  ],
};

export const howItWorks = {
  heading: "Simple coverage for the moments you cannot pick up.",
  steps: [
    {
      title: "Customer calls your normal number.",
      body: "Nothing changes for your customers. Your team answers like always during the day.",
    },
    {
      title: "If call is missed, customer gets a text back.",
      body: "Text goes out fast, usually under 60 seconds, with your business name first. First text has no link. It asks what they need and how urgent it is.",
    },
    {
      title: "You get alerted right away.",
      body: "You see name, number, service need, and urgency. You or your team call back and book the job your normal way.",
    },
    {
      title: "After hours coverage stays on.",
      body: "When office is closed, missed callers still hear back. Emergency wording sends urgent alert to owner. Booking requests wait for your confirmation so nobody gets double booked.",
    },
    {
      title: "Weekly rescued leads report.",
      body: "Every week you see missed calls, texts sent, replies, conversations started, and bookings you confirm. No inflated claims. If numbers are weak, we say so.",
    },
  ],
  voiceNote:
    "We start with text first because it is clear and easy to trust. Voice answering is added only after your wording, emergency rules, Spanish handling, and test calls pass. No fake owner voice. Caller is told it is an automated assistant, and human help is always an option.",
};

export const fits = {
  heading: "Built first for busy Triad trades.",
  body: "Lead Rescue fits HVAC, plumbing, and electrical shops in Greensboro, High Point, Burlington, and Mebane that get steady calls, miss calls while on jobs, close evenings or weekends, and have room for extra work.",
  list: [
    "You get about 80 or more calls a month",
    "Average job is about $300 or more",
    "Owner or techs answer phones between jobs",
    "No full time receptionist covering every hour",
    "You can call rescued leads back fast",
    "You want local setup and plain weekly reporting",
  ],
};

export const notFit = {
  heading: "I will tell you if it does not fit.",
  body: "If you get very few calls, answer almost every call already, stay booked full with no room for extra jobs, or already use a system that covers missed calls well, Lead Rescue may not pay for itself. In that case I will say so and point you to Google Business Profile help, review help, or nothing at all. I would rather decline than sell you something that will not work.",
};

export const pricing = {
  heading: "Founding pilot pricing for first local shops.",
  tiers: [
    {
      name: "Founding Lead Rescue",
      monthly: "149",
      price: "$149 a month plus $297 setup",
      body: "For first 5 to 10 shops. Price locked for 6 months. 90 day pilot, then month to month. Includes missed call text back, after hours coverage, owner alerts, booking request help, reminders, review requests done the right way, weekly rescued leads report, setup, wording approval, and test calls.",
    },
    {
      name: "Standard Lead Rescue",
      monthly: "197",
      price: "$197 a month plus $297 setup",
      body: "Same service after founding spots fill.",
    },
    {
      name: "Text Only Coverage",
      monthly: "97",
      price: "$97 a month plus setup quoted after audit",
      body: "Missed call text back and owner alerts for smaller shops that do not need after hours voice coverage yet.",
    },
  ],
  note: "Setup covers your call flow, message wording, emergency rules, Spanish text template, alert routing, calendar rules, carrier registration, and test calls before launch. No guaranteed jobs. No guaranteed revenue. We judge pilot by rescued conversations and bookings you confirm.",
};

export const demo = {
  heading: "Want to see the exact text your customer would get?",
  body: "Tell me your business name, city, and best number. I will show you a sample missed call text made for your shop. You can judge it in 20 seconds. If it sounds like a robot or does not fit how you talk to customers, we fix wording or we do not launch.",
};

export const proofLine =
  "Now opening founding pilot for Triad HVAC, plumbing, and electrical shops. Weekly reporting starts day one.";

export const faqs = [
  {
    question: "Will this sound like a robot?",
    answer:
      "Text comes first and uses your business name and wording you approve. It does not pretend to be you. Voice is added only after test calls pass, caller is told it is an automated assistant, and asking for a human routes to you.",
  },
  {
    question: "What if customer ignores text or spam filters it?",
    answer:
      "That can happen. We reduce risk with fast reply, business name first, short plain text, no link in first message, and proper carrier registration. Owner also gets alert to call back. Some customers still ignore it, which is why weekly report counts real replies, not promises.",
  },
  {
    question: "Do I have to change my number?",
    answer:
      "No. Keep your number. Keep answering when you can. Lead Rescue only steps in on missed calls and after hours.",
  },
  {
    question: "What about emergencies?",
    answer:
      "You set emergency rules before launch. Urgent words trigger immediate owner alert. System never promises arrival time and never quotes price. For life safety danger, caller is told to call 911.",
  },
  {
    question: "What about Spanish callers?",
    answer:
      "We set bilingual greeting and Spanish text template. If voice quality is not proven for your shop, Spanish callers route to text and owner alert instead of a weak voice experience.",
  },
  {
    question: "What about spam calls?",
    answer:
      "Spam and robocall numbers are filtered where possible so they do not get text back or waste your time. Weekly report separates real conversations from junk.",
  },
  {
    question: "Can it double book us?",
    answer:
      "Booking is a request until you confirm, especially in first weeks. Calendar rules, buffers, and service area limits are set during setup.",
  },
  {
    question: "What if I already use Jobber or Housecall Pro?",
    answer:
      "We check your current setup first. If your system already covers missed calls well, do not stack another tool. If there is a gap after hours or on missed calls, Lead Rescue can cover that gap and alert your team.",
  },
  {
    question: "How do reviews work?",
    answer:
      "After a completed job, every customer can get same review request. No gating. No incentives. No fake reviews. We follow Google and FTC rules.",
  },
  {
    question: "Can I cancel?",
    answer:
      "After 90 day pilot, service is month to month. You can cancel and keep your number. Your customer data belongs to you. We export your lead records and delete our copy on request, subject to legal record needs.",
  },
  {
    question: "Who sets this up?",
    answer:
      "I do. I am local in Greensboro, reachable, and I show you test calls and weekly numbers. Founding spots are capped so support stays personal while I am in school and working.",
  },
];
