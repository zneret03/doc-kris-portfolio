import { render, screen, within } from "@testing-library/react";

import { FaqDocument } from "@/features/faq/components/faq-document";
import { answerText, faqGroups, type FaqGroup } from "@/features/faq/content";

const intro = {
  title: "Frequently asked questions",
  description: ["Not here? Call ", { kind: "phone" as const, href: "tel:+639000000000", label: "0900-000-0000" }, "."],
};

const groups: FaqGroup[] = [
  {
    id: "visits",
    title: "Booking and visits",
    faqs: [
      {
        id: "how-to-book",
        question: "How do I book a consultation?",
        short: "Online or by phone.",
        details: [
          [
            "Book on ",
            { kind: "external", href: "https://booking.example/doc", label: "the booking page", site: "SeriousMD" },
            ".",
          ],
        ],
      },
      {
        id: "emergencies",
        question: "What if it's an emergency?",
        short: "Go to the nearest emergency department.",
        urgent: true,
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
        short: "2 hospitals.",
        details: [["A consultant at:"], ["See the ", { kind: "page", href: "/specialties", label: "specialties page" }, "."]],
        list: ["First Hospital", "Second Hospital"],
      },
    ],
  },
];

describe("FaqDocument", () => {
  it("puts each question under its group, with the short answer first", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    expect(screen.getByRole("heading", { level: 1, name: "Frequently asked questions" })).toBeInTheDocument();
    const visits = screen.getByRole("region", { name: "Booking and visits" });
    const question = within(visits).getByRole("heading", { level: 3, name: "How do I book a consultation?" });
    expect(question.nextElementSibling).toHaveTextContent("Online or by phone.");
    expect(within(visits).getByText("Go to the nearest emergency department.")).toBeInTheDocument();
  });

  it("keeps links inside the sentences and says when one opens a new tab", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    const booking = screen.getByRole("link", { name: "the booking page (opens SeriousMD in a new tab)" });
    expect(booking).toHaveAttribute("href", "https://booking.example/doc");
    expect(booking).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "0900-000-0000" })).toHaveAttribute("href", "tel:+639000000000");
    expect(screen.getByRole("link", { name: "specialties page" })).toHaveAttribute("href", "/specialties");
  });

  it("lists an answer's items", () => {
    render(<FaqDocument intro={intro} groups={groups} />);

    const treatment = screen.getByRole("region", { name: "Treatment" });
    expect(within(treatment).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "First Hospital",
      "Second Hospital",
    ]);
  });
});

describe("answerText", () => {
  it("gives structured data the short answer, the details and the list as plain text", () => {
    expect(answerText(groups[1].faqs[0])).toBe(
      "2 hospitals. A consultant at: See the specialties page. First Hospital; Second Hospital.",
    );
  });

  it("gives every drafted question a short answer and a unique anchor", () => {
    const faqs = faqGroups.flatMap((group) => group.faqs);

    expect(new Set(faqs.map((faq) => faq.id)).size).toBe(faqs.length);
    for (const faq of faqs) expect(faq.short.length).toBeGreaterThan(0);
  });
});
