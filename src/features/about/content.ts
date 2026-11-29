import { doctorName, site } from "@/config/site";

// From Dr. Francisco's CV (2026) and notes (November 2026). The birth date,
// home address and the referees' phone numbers stay off the site on purpose.
// So do dates and lengths of training, and the awards, research and
// continuing education on the CV, at the doctor's request.

const { doctor } = site;

export const aboutIntro = {
  title: `About ${doctorName}`,
  subtitle: `Orthopaedic surgeon in ${site.location.locality}, fellowship-trained in sports medicine and in hip and knee replacement.`,
  portraitCaption: {
    name: `${doctor.legalName}, ${doctor.postNominals}`,
    credentials:
      "Diplomate, Philippine Board of Orthopaedics; Fellow, Philippine Orthopaedic Association; Fellow, Philippine Orthopaedic Society for Sports Medicine",
  },
};

export const ethos = {
  heading: "Background and approach",
  paragraphs: [
    `${doctorName} is from Iloilo City, studied medicine at West Visayas State University and trained in orthopaedic surgery at Western Visayas Medical Center. Two fellowships followed: adult arthritis, hip and knee replacement under Dr. Ramon B. Gustilo, and sports medicine and minimally invasive surgery at Makati Medical Center.`,
    `Away from the clinic, Dr. ${doctor.familyName} plays football, basketball and guitar.`,
  ],
  tenets: [
    {
      title: "Least invasive first",
      description:
        "Medicine, physiotherapy, bracing and ultrasound-guided injections come before surgery, and keyhole surgery before open surgery.",
    },
    {
      title: "Measured by movement",
      description: "The goal is getting you back to work, sport and everyday life.",
    },
    {
      title: "In your language",
      description: "Consultations in English, Filipino or Ilonggo.",
    },
  ],
};

export const credentials = [
  {
    category: "Diplomate",
    title: "Philippine Board of Orthopaedics",
    credential: "Diplomate, Philippine Board of Orthopaedics (DPBO)",
    description: "Board certified in orthopaedic surgery.",
  },
  {
    category: "Fellow",
    title: "Philippine Orthopaedic Association",
    credential: "Fellow, Philippine Orthopaedic Association (FPOA)",
    description: "Conferred by the national society of orthopaedic surgeons.",
  },
  {
    category: "Fellow",
    title: "Philippine Orthopaedic Society for Sports Medicine",
    credential: "Fellow, Philippine Orthopaedic Society for Sports Medicine (FPOSSM)",
    description: "Conferred by the national society of orthopaedic surgeons in sports medicine.",
  },
  {
    category: "Licensed physician",
    title: "Professional Regulation Commission",
    credential: "Physician license, Professional Regulation Commission (Philippines)",
    description: "Passed the Physician Licensure Examination.",
  },
];

// In chronological order, without dates
export const careerTimeline = [
  {
    title: "Doctor of Medicine",
    institution: "West Visayas State University",
    place: "Iloilo City",
    institutionType: "CollegeOrUniversity" as const,
    description:
      "After a BS in Biological Sciences at the same university, with clinical clerkship at West Visayas State University Medical Center.",
  },
  {
    title: "Postgraduate internship",
    institution: "The Doctors Hospital",
    place: "Bacolod City",
    institutionType: "Hospital" as const,
    description: "Hospital rotations through the main fields of medicine before licensure.",
  },
  {
    title: "Orthopaedic residency",
    institution: "Western Visayas Medical Center",
    place: "Iloilo City",
    institutionType: "Hospital" as const,
    description: "Specialty training in the surgical and non-surgical care of bones, joints and muscles.",
  },
  {
    title: "Fellowship in adult arthritis, hip and knee replacement",
    institution: "Dr. Ramon B. Gustilo Hospital",
    place: "Manapla, Negros Occidental",
    institutionType: "Hospital" as const,
    description: "Training in hip and knee replacement surgery under Dr. Ramon B. Gustilo.",
  },
  {
    title: "Fellowship in sports medicine and minimally invasive surgery",
    institution: "Makati Medical Center",
    place: "Makati City",
    institutionType: "Hospital" as const,
    description: "Training in arthroscopic (keyhole) and other sports medicine surgery.",
  },
];

export const hospitalAffiliations = {
  intro: `Dr. ${doctor.familyName} is an orthopaedic consultant at these hospitals.`,
};

export const aboutCta = {
  title: "Schedule a consultation",
  description:
    "For a sports injury, joint pain, arthritis or a fracture, or a second opinion before surgery.",
  cta: "Request a consultation",
  note: `Clinic hours at ${site.location.name}: ${site.hours.map((row) => `${row.label}, ${row.value}`).join("; ")}.`,
};
