import { Container } from "@/components/container";
import { doctorName, site } from "@/config/site";
import { FaqDocument } from "@/features/faq/components/faq-document";
import { answerText, faqGroups, faqIntro } from "@/features/faq/content";
import { JsonLd } from "@/features/seo/components/json-ld";
import { pageMetadata } from "@/features/seo/metadata";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/features/seo/structured-data";

const title = "Frequently Asked Questions";
const description = `Answers about booking, online consultations, clinic hours and treatment with ${doctorName}, orthopedic surgeon in ${site.location.locality}.`;

export const metadata = pageMetadata({ title, description, path: "/faq" });

export default function FaqPage() {
  return (
    <Container className="pb-10">
      <FaqDocument intro={faqIntro} groups={faqGroups} />
      <JsonLd
        data={[
          faqPageJsonLd({
            path: "/faq",
            questions: faqGroups.flatMap((group) =>
              group.faqs.map((faq) => ({ question: faq.question, answer: answerText(faq) })),
            ),
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: title, path: "/faq" },
          ]),
        ]}
      />
    </Container>
  );
}
