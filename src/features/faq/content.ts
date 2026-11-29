import { directionsUrl, mapsUrl, site, telHref } from "@/config/site";

// Drafted in November 2026 from facts already on the site, for Dr. Francisco
// to review before launch. Questions about fees, HMOs, PhilHealth and
// referrals wait for the doctor's own answers.

export type FaqLink =
  /** Leaves the site in a new tab; `site` names the destination for screen readers */
  | { kind: "external"; href: string; label: string; site: string }
  /** A page on this site */
  | { kind: "page"; href: string; label: string }
  | { kind: "phone"; href: string; label: string };

/** Running text: plain words and links, in reading order */
export type Inline = string | FaqLink;

export type Faq = {
  /** Anchor, so a question can be linked as /faq#<id> */
  id: string;
  question: string;
  /** The answer in a line, set large: what the patient needs to know first */
  short: string;
  /** The details, one array of runs per paragraph */
  details?: Inline[][];
  list?: string[];
  /** Safety information, set apart on a raised surface */
  urgent?: boolean;
};

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

const { contact, doctor, location } = site;
const drName = `Dr. ${doctor.familyName}`;
const hours = site.hours.map((row) => `${row.label}, ${row.value}`).join("; ");
const languages = `${doctor.languages.slice(0, -1).join(", ")} or ${doctor.languages.at(-1)}`;
const phone: FaqLink = { kind: "phone", href: telHref(contact.phone), label: contact.phone.display };

export const faqIntro: { title: string; description: Inline[] } = {
  title: "Frequently asked questions",
  description: [
    `What patients ask before seeing ${drName}. If your question isn't here, call the clinic at `,
    phone,
    ".",
  ],
};

export const faqGroups: FaqGroup[] = [
  {
    id: "booking-and-visits",
    title: "Booking and visits",
    faqs: [
      {
        id: "how-to-book",
        question: "How do I book a consultation?",
        short: "Online or by phone.",
        details: [
          [
            "Book on ",
            { kind: "external", href: site.bookingHref, label: `${drName}'s SeriousMD page`, site: "SeriousMD" },
            ", or call ",
            phone,
            ".",
          ],
        ],
      },
      {
        id: "online-consultation",
        question: "Can I consult online?",
        short: "Yes, by video.",
        details: [
          [
            "Video consultations are booked on ",
            { kind: "external", href: site.onlineBookingHref, label: "NowServing", site: "NowServing" },
            ", SeriousMD's booking service. You answer a few questions first, and the consultation itself happens in the NowServing app.",
          ],
        ],
      },
      {
        id: "clinic-hours",
        question: `When is ${drName} in clinic?`,
        short: `${hours}.`,
      },
      {
        id: "clinic-location",
        question: "Where is the clinic?",
        short: `${location.name}, 3rd floor.`,
        details: [
          [
            `${location.streetAddress}, ${location.locality}. Ask at the main lobby for the orthopaedic clinic; there's lift access to the 3rd floor. `,
            { kind: "external", href: mapsUrl(), label: "See it on Google Maps", site: "Google Maps" },
            " or ",
            { kind: "external", href: directionsUrl(), label: "get directions", site: "Google Maps" },
            ".",
          ],
        ],
      },
      {
        id: "what-to-bring",
        question: "What should I bring?",
        short: "Your X-rays and MRI scans.",
        details: [["Bring any you've had, with their reports, so they can be reviewed at your consultation."]],
      },
      {
        id: "languages",
        question: `Can I talk to ${drName} in Ilonggo or Filipino?`,
        short: "Yes.",
        details: [[`Consultations are in ${languages}.`]],
      },
      {
        id: "emergencies",
        question: "What if it's an emergency?",
        short: "Go to the nearest emergency department.",
        details: [
          [
            `Or call ${contact.emergencyNumber}. Don't wait for a clinic day or an online consultation.`,
          ],
        ],
        urgent: true,
      },
    ],
  },
  {
    id: "treatment",
    title: "Treatment",
    faqs: [
      {
        id: "conditions-treated",
        question: `What does ${drName} treat?`,
        short: "Sports injuries, arthritis, fractures and wounds.",
        details: [
          [
            "Treatment ranges from ultrasound-guided injections and casting to keyhole surgery and hip and knee replacement. Each one is explained on the ",
            { kind: "page", href: "/specialties", label: "specialties page" },
            ".",
          ],
        ],
      },
      {
        id: "hospitals",
        question: `Which hospitals is ${drName} affiliated with?`,
        short: `${site.hospitals.length} hospitals.`,
        details: [[`${drName} is an orthopaedic consultant at:`]],
        list: [...site.hospitals],
      },
      {
        id: "second-opinion",
        question: "Can I get a second opinion before surgery?",
        short: "Yes. Bring your scans.",
        details: [
          [`${drName} will go through your X-rays, MRI and reports with you and explain every option.`],
        ],
      },
      {
        id: "surgery",
        question: "Will I need surgery?",
        short: "Not necessarily.",
        details: [
          [
            "Treatment starts with the least invasive option that will work: medicine, physiotherapy, bracing or an ultrasound-guided injection. Surgery is offered when it's the better option, and every step is explained before you decide.",
          ],
        ],
      },
    ],
  },
];

/** Running text without markup: link labels stand in for the links */
export function plainText(runs: Inline[]) {
  return runs.map((run) => (typeof run === "string" ? run : run.label)).join("");
}

/** An answer as plain text for structured data: exactly the page's words */
export function answerText(faq: Faq) {
  const details = (faq.details ?? []).map(plainText);
  const list = faq.list ? [`${faq.list.join("; ")}.`] : [];
  return [faq.short, ...details, ...list].join(" ");
}
