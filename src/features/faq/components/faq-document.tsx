import { Fragment } from "react";
import Link from "next/link";

import { BookingLink } from "@/components/booking-link";
import type { Faq, FaqGroup, Inline } from "@/features/faq/content";
import { cn } from "@/lib/utils";

// Links sit inside the sentences: teal with an underline that thickens on
// hover, the one hover signal design.md allows for links. Each stays on one
// line (CLAUDE.md: clickable text never wraps); the sentence breaks around it.
const inlineLinkClassName =
  "rounded-sm whitespace-nowrap text-primary underline decoration-primary/40 decoration-1 underline-offset-4 transition-colors hover:decoration-primary hover:decoration-2 focus-ring motion-reduce:transition-none";

function Prose({ runs }: { runs: Inline[] }) {
  return runs.map((run, index) => {
    if (typeof run === "string") return <Fragment key={index}>{run}</Fragment>;
    switch (run.kind) {
      case "external":
        return (
          <BookingLink key={index} href={run.href} service={run.site} className={inlineLinkClassName}>
            {run.label}
          </BookingLink>
        );
      case "page":
        return (
          <Link key={index} href={run.href} className={inlineLinkClassName}>
            {run.label}
          </Link>
        );
      case "phone":
        return (
          <a key={index} href={run.href} className={inlineLinkClassName}>
            {run.label}
          </a>
        );
    }
  });
}

// The patient's question in small type, then the short answer in the serif,
// the way a clinician gives the bottom line first, then the details.
function Answer({ faq }: { faq: Faq }) {
  return (
    <div
      id={faq.id}
      className={cn("flex flex-col gap-3", faq.urgent && "rounded-2xl bg-surface-low p-6 sm:p-8")}
    >
      <h3 className="text-title-md font-semibold text-muted-foreground">{faq.question}</h3>
      <p className="text-balance text-headline-md text-foreground">{faq.short}</p>
      {faq.details?.map((runs, index) => (
        <p key={index} className="max-w-[60ch] text-body-md leading-relaxed text-muted-foreground">
          <Prose runs={runs} />
        </p>
      ))}
      {faq.list && (
        <ul className="flex list-disc flex-col gap-1 pl-5 text-body-md text-muted-foreground marker:text-primary">
          {faq.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

type FaqDocumentProps = {
  intro: { title: string; description: Inline[] };
  groups: FaqGroup[];
};

// Long Document (design.md) with hanging heads: on wide screens each group's
// title sits in the margin and stays in view while its answers scroll past.
// Every answer is on the page; nothing to expand.
export function FaqDocument({ intro, groups }: FaqDocumentProps) {
  return (
    <article className="flex flex-col gap-14 pt-6 pb-12 md:pb-16 lg:gap-20 lg:pt-10">
      <header className="flex max-w-[56ch] flex-col gap-4">
        <h1 className="text-headline-xl-mobile text-foreground md:text-headline-xl">{intro.title}</h1>
        <p className="text-body-lg text-muted-foreground">
          <Prose runs={intro.description} />
        </p>
      </header>

      {groups.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`${group.id}-title`}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8"
        >
          <div className="lg:col-span-4">
            <h2
              id={`${group.id}-title`}
              className="text-headline-md text-foreground sm:text-headline-lg lg:sticky lg:top-28"
            >
              {group.title}
            </h2>
          </div>
          <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
            {group.faqs.map((faq) => (
              <Answer key={faq.id} faq={faq} />
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
