import { doctorFullName } from "@/config/site";
import { faqIntro } from "@/features/faq/content";
import { ogImageContentType, ogImageSize, renderOgImage } from "@/features/seo/og-image";

export const alt = `${faqIntro.title}: ${doctorFullName}`;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return renderOgImage({
    section: "FAQs",
    title: faqIntro.title,
    description: "Booking, online consultations, clinic hours and treatment, answered.",
  });
}
