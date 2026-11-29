import { render, screen, within } from "@testing-library/react";

import { site } from "@/config/site";
import { FaqDocument } from "@/features/faq/components/faq-document";
import { answerText, faqGroups, type FaqGroup } from "@/features/faq/content";

const intro = { title: "Frequently asked questions", description: "What patients ask most." };

const groups: FaqGroup[] = [
  {
    id: "visits",
    title: "Booking and visits",
    faqs: [
      {
        id: "how-to-book",
        question: "How do I book a consultation?",
        answer: ["Book online, or call the clinic."],
        links: [
          { kind: "booking", href: "https://booking.example/doc", label: "Book online", service: "SeriousMD" },
          { kind: "phone", href: "tel:+639000000000", label: "Call 0900-000-0000" },
        ],
      },
    ],
  },
  {
    id: "treatment",
    title: "Treatment",
    faqs: [
      {
        id: "hospitals",
        question: "Which hospitals?",
        answer: ["These hospitals:"],
        list: ["First Hospital", "Second Hospital"],
        links: [{ kind: "page", href: "/specialties", label: "Specialties and services" }],
      },
    ],
  },
];

describe("FaqDocument", () => {
  it("nests each question under its group in the page outline", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    expect(screen.getByRole("heading", { level: 1, name: "Frequently asked questions" })).toBeInTheDocument();
    const visits = screen.getByRole("region", { name: "Booking and visits" });
    expect(
      within(visits).getByRole("heading", { level: 3, name: "How do I book a consultation?" }),
    ).toBeInTheDocument();
    expect(within(visits).getByText("Book online, or call the clinic.")).toBeInTheDocument();
  });

  it("opens booking links in a new tab and says so to screen readers", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    const booking = screen.getByRole("link", { name: "Book online (opens SeriousMD in a new tab)" });
    expect(booking).toHaveAttribute("href", "https://booking.example/doc");
    expect(booking).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Call 0900-000-0000" })).toHaveAttribute(
      "href",
      "tel:+639000000000",
    );
  });

  it("lists an answer's items and links to pages on the site", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    const treatment = screen.getByRole("region", { name: "Treatment" });
    expect(within(treatment).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "First Hospital",
      "Second Hospital",
    ]);
    expect(within(treatment).getByRole("link", { name: "Specialties and services" })).toHaveAttribute(
      "href",
      "/specialties",
    );
  });

  it("closes with booking and the clinic phone", () => {
    render(<FaqDocument intro={intro} groups={[]} />);

    const closing = screen.getByRole("region", { name: "Still have a question?" });
    expect(within(closing).getByRole("link", { name: /^Book a consultation/ })).toHaveAttribute(
      "href",
      site.bookingHref,
    );
    expect(within(closing).getByRole("link", { name: `Call ${site.contact.phone.display}` })).toBeInTheDocument();
  });
});

describe("answerText", () => {
  it("joins the paragraphs and list into the plain text structured data needs", () => {
    expect(answerText(groups[1].faqs[0])).toBe("These hospitals: First Hospital; Second Hospital.");
  });

  it("gives every drafted question an answer and a unique anchor", () => {
    const faqs = faqGroups.flatMap((group) => group.faqs);

    expect(new Set(faqs.map((faq) => faq.id)).size).toBe(faqs.length);
    for (const faq of faqs) expect(answerText(faq).length).toBeGreaterThan(0);
  });
});
