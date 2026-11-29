import Link from "next/link";

import { BookingLink } from "@/components/booking-link";
import { textLinkClassName } from "@/components/text-link";
import { faqClosing, type FaqGroup, type FaqLink } from "@/features/faq/content";

function AnswerLink({ link }: { link: FaqLink }) {
  switch (link.kind) {
    case "booking":
      return (
        <BookingLink href={link.href} service={link.service} className={textLinkClassName}>
          {link.label}
          <span aria-hidden>→</span>
        </BookingLink>
      );
    case "page":
      return (
        <Link href={link.href} className={textLinkClassName}>
          {link.label}
          <span aria-hidden>→</span>
        </Link>
      );
    case "phone":
      return (
        <a href={link.href} className={textLinkClassName}>
          {link.label}
        </a>
      );
  }
}

type FaqDocumentProps = {
  intro: { title: string; description: string };
  groups: FaqGroup[];
};

// Long Document (design.md): one 65ch column, every answer in full (no
// accordions, nothing to reveal), typographic links instead of buttons.
export function FaqDocument({ intro, groups }: FaqDocumentProps) {
  return (
    <article className="mx-auto flex max-w-prose flex-col gap-14 py-12 md:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-headline-xl-mobile text-foreground md:text-headline-xl">{intro.title}</h1>
        <p className="text-body-lg text-muted-foreground">{intro.description}</p>
      </header>

      {groups.map((group) => (
        <section key={group.id} aria-labelledby={`${group.id}-title`} className="flex flex-col gap-10">
          <h2 id={`${group.id}-title`} className="text-headline-lg text-foreground">
            {group.title}
          </h2>
          {group.faqs.map((faq) => (
            <div key={faq.id} id={faq.id} className="flex flex-col gap-3">
              <h3 className="text-headline-sm text-foreground">{faq.question}</h3>
              {faq.answer.map((paragraph) => (
                <p key={paragraph} className="text-body-md leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {faq.list && (
                <ul className="flex list-disc flex-col gap-1 pl-5 text-body-md text-muted-foreground marker:text-primary">
                  {faq.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {faq.links && (
                <p className="flex flex-wrap items-baseline gap-x-6 gap-y-3 pt-1">
                  {faq.links.map((link) => (
                    <AnswerLink key={link.href} link={link} />
                  ))}
                </p>
              )}
            </div>
          ))}
        </section>
      ))}

      <section aria-labelledby="faq-closing-title" className="flex flex-col gap-4">
        <h2 id="faq-closing-title" className="text-headline-lg text-foreground">
          {faqClosing.title}
        </h2>
        <p className="text-body-md leading-relaxed text-muted-foreground">{faqClosing.description}</p>
        <p className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <BookingLink className={textLinkClassName}>
            {faqClosing.cta}
            <span aria-hidden>→</span>
          </BookingLink>
          <AnswerLink link={faqClosing.phone} />
        </p>
      </section>
    </article>
  );
}
