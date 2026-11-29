import { doctorName, formatAddressLines, site, telHref } from "@/config/site";

// Drafted in November 2026 from facts already on the site, for Dr. Francisco
// to review before launch. Questions about fees, HMOs, PhilHealth and
// referrals wait for the doctor's own answers.

export type FaqLink =
  /** Booking on SeriousMD or NowServing, in a new tab named for screen readers */
  | { kind: "booking"; href: string; label: string; service: string }
  /** A page on this site */
  | { kind: "page"; href: string; label: string }
  | { kind: "phone"; href: string; label: string };

export type Faq = {
  /** Anchor, so a question can be linked as /faq#<id> */
  id: string;
  question: string;
  answer: string[];
  list?: string[];
  links?: FaqLink[];
};

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

const { contact, doctor, location } = site;
const drName = `Dr. ${doctor.familyName}`;
const hours = site.hours.map((row) => `${row.label}, ${row.value}`).join("; ");
const languages = `${doctor.languages.slice(0, -1).join(", ")} or ${doctor.languages.at(-1)}`;
const phoneLink: FaqLink = {
  kind: "phone",
  href: telHref(contact.phone),
  label: `Call ${contact.phone.display}`,
};

export const faqIntro = {
  title: "Frequently asked questions",
  description: `What patients ask most about booking, clinic visits and treatment with ${doctorName}.`,
};

export const faqGroups: FaqGroup[] = [
  {
    id: "booking-and-visits",
    title: "Booking and visits",
    faqs: [
      {
        id: "how-to-book",
        question: "How do I book a consultation?",
        answer: [`Book online on ${drName}'s SeriousMD page, or call ${contact.phone.display}.`],
        links: [
          { kind: "booking", href: site.bookingHref, label: "Book on SeriousMD", service: "SeriousMD" },
          phoneLink,
        ],
      },
      {
        id: "online-consultation",
        question: "Can I consult online?",
        answer: [
          "Yes. Video consultations are booked on NowServing, SeriousMD's booking service. You answer a few questions first, and the consultation itself happens in the NowServing app.",
        ],
        links: [
          {
            kind: "booking",
            href: site.onlineBookingHref,
            label: "Book an online consultation",
            service: "NowServing",
          },
        ],
      },
      {
        id: "clinic-location-and-hours",
        question: `Where is the clinic, and when is ${drName} there?`,
        answer: [
          `The orthopaedic clinic is on the 3rd floor of ${location.name}, ${formatAddressLines().join(", ")}, with lift access from the main lobby.`,
          `Clinic hours: ${hours}.`,
        ],
        links: [{ kind: "page", href: "/clinic", label: "Clinic details and directions" }],
      },
      {
        id: "what-to-bring",
        question: "What should I bring to my first consultation?",
        answer: [
          "Any X-rays and MRI scans you've had, with their reports, so they can be reviewed at the consultation.",
        ],
      },
      {
        id: "languages",
        question: `Can I talk to ${drName} in Ilonggo or Filipino?`,
        answer: [`Yes. Consultations are in ${languages}.`],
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
        answer: [
          "Sports injuries, joint pain and arthritis, broken bones, and wounds that are slow to heal. Treatment ranges from ultrasound-guided injections and casting to keyhole surgery and hip and knee replacement.",
        ],
        links: [{ kind: "page", href: "/specialties", label: "Specialties and services" }],
      },
      {
        id: "surgery",
        question: "Will I need surgery?",
        answer: [
          "Not necessarily. Treatment starts with the least invasive option that will work: medicine, physiotherapy, bracing or an ultrasound-guided injection. Surgery is offered when it's the better option, and every step is explained before you decide.",
        ],
      },
      {
        id: "second-opinion",
        question: "Can I get a second opinion before surgery?",
        answer: [
          `Yes. Bring your X-rays, MRI scans and reports, and ${drName} will review them with you and explain every option.`,
        ],
      },
      {
        id: "hospitals",
        question: `Which hospitals is ${drName} affiliated with?`,
        answer: [`${drName} is an orthopaedic consultant at these hospitals:`],
        list: [...site.hospitals],
      },
      {
        id: "emergencies",
        question: "What should I do in an emergency?",
        answer: [
          `For a serious injury that can't wait, call ${contact.emergencyNumber} or go to the nearest emergency department. Don't wait for a clinic appointment or an online consultation.`,
        ],
      },
    ],
  },
];

export const faqClosing = {
  title: "Still have a question?",
  description: `Call the clinic, or book a consultation and ask ${drName} in person.`,
  cta: "Book a consultation",
  phone: phoneLink,
};

/** An answer as plain text, for structured data: the page's words without markup */
export function answerText(faq: Faq) {
  const list = faq.list ? [`${faq.list.join("; ")}.`] : [];
  return [...faq.answer, ...list].join(" ");
}
