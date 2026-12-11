import { Award, ExternalLink, Star } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useLang } from "@/contexts/LanguageContext";
import khamsatCert from "@/assets/certs/khamsat.png";
import imgGoogleProgram from "@/assets/certs/google-program.png";
import imgAskQuestions from "@/assets/certs/ask-questions.png";
import imgPrepareData from "@/assets/certs/prepare-data.png";
import imgProcessData from "@/assets/certs/process-data.png";
import imgAnalyzeData from "@/assets/certs/analyze-data.png";
import imgShareData from "@/assets/certs/share-data.png";
import imgRProgramming from "@/assets/certs/r-programming.png";
import imgCapstone from "@/assets/certs/capstone.png";
import imgAccelerateAI from "@/assets/certs/accelerate-ai.png";
import imgIbm1 from "@/assets/certs/ibm-workflow-1.png";
import imgIbm2 from "@/assets/certs/ibm-workflow-2.png";
import imgIbm3 from "@/assets/certs/ibm-workflow-3.png";
import imgKeras from "@/assets/certs/keras-tensorflow.png";
import imgPythonBasics from "@/assets/certs/python-basics.png";
import imgIntroDL from "@/assets/certs/intro-deep-learning.png";
import imgDigitalTransformation from "@/assets/certs/digital-transformation.png";
import imgPowerBiHarnessing from "@/assets/certs/powerbi-harnessing.png";
import imgExcelPrepare from "@/assets/certs/excel-prepare.png";
import imgFoundations from "@/assets/certs/foundations.png";

type Skill = { name: string; value: number };

type Cert = {
  title: string;
  issuer: string;
  date: string;
  verify: string;
  featured?: boolean;
  description?: string;
  featuredTags?: string[];
  certificatePdf?: string;
  certImage?: string;
  skills: Skill[];
};

const GOOGLE_PROGRAM = "https://coursera.org/verify/professional-cert/ADVHN61IQABR";

export const certificates: Cert[] = [
  {
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft · PL-300",
    date: "Jul 2026",
    verify:
      "https://learn.microsoft.com/api/credentials/share/en-us/Khaleilaya51301903-0899/39794F9EDCB7E21A?sharingId=EBBB0B50DA87953F",
    featured: true,
    description:
      "Microsoft's official credential for Power BI data analysts — covering data preparation and modeling with Power Query and DAX, building interactive reports and dashboards, and deploying and securing analytics assets for business decision-making.",
    skills: [
      { name: "Power BI Reports", value: 95 },
      { name: "DAX & Data Modeling", value: 90 },
      { name: "Power Query (ETL)", value: 92 },
    ],
  },
  {
    title: "Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft · DP-900",
    date: "Nov 2026",
    verify:
      "https://learn.microsoft.com/en-us/users/khaleilaya51301903-0899/credentials/certification/azure-data-fundamentals?tab=credentials-tab",
    featured: true,
    description:
      "Microsoft's official credential validating foundational knowledge of core data concepts, relational and non-relational data, and analytics workloads on Microsoft Azure.",
    featuredTags: ["Azure Data Services", "Core Data Concepts", "Data Analytics Workloads"],
    certificatePdf: "/microsoft-azure-data-fundamentals.pdf",
    skills: [],
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google · Coursera (8-course program)",
    date: "Apr 2026",
    verify: GOOGLE_PROGRAM,
    certImage: imgGoogleProgram,
    skills: [
      { name: "End-to-End Analysis", value: 93 },
      { name: "SQL & Spreadsheets", value: 89 },
      { name: "Tableau & R", value: 87 },
    ],
  },
  {
    title: "Harnessing the Power of Data with Power BI",
    issuer: "Microsoft · Coursera",
    date: "Jun 2026",
    verify: "https://coursera.org/verify/NN62P0ILSWF0",
    certImage: imgPowerBiHarnessing,
    skills: [
      { name: "Power BI Dashboards", value: 93 },
      { name: "Data Modeling", value: 88 },
      { name: "DAX Basics", value: 85 },
    ],
  },
  {
    title: "Preparing Data for Analysis with Microsoft Excel",
    issuer: "Microsoft · Coursera",
    date: "Jun 2026",
    verify: "https://coursera.org/verify/R3T06I3PIV3K",
    certImage: imgExcelPrepare,
    skills: [
      { name: "Excel Data Cleaning", value: 92 },
      { name: "Pivot Tables", value: 89 },
      { name: "Data Preparation", value: 86 },
    ],
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google · Coursera",
    date: "Mar 2026",
    verify: "https://coursera.org/verify/POPB40MQHFHX",
    certImage: imgFoundations,
    skills: [
      { name: "Analytical Thinking", value: 88 },
      { name: "Data Life Cycle", value: 90 },
      { name: "Analytics Toolkit", value: 85 },
    ],
  },
  {
    title: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google · Coursera",
    date: "Mar 2026",
    verify: "https://coursera.org/verify/VRM1C6H41G91",
    certImage: imgAskQuestions,
    skills: [
      { name: "Problem Framing", value: 90 },
      { name: "Stakeholder Questions", value: 87 },
      { name: "Structured Thinking (SMART)", value: 85 },
    ],
  },
  {
    title: "Prepare Data for Exploration",
    issuer: "Google · Coursera",
    date: "Mar 2026",
    verify: "https://coursera.org/verify/DC9VJ1LLIV8K",
    certImage: imgPrepareData,
    skills: [
      { name: "Data Collection & Bias", value: 88 },
      { name: "SQL Queries", value: 86 },
      { name: "Data Ethics & Privacy", value: 84 },
    ],
  },
  {
    title: "Process Data from Dirty to Clean",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/LK1T531PH0QO",
    certImage: imgProcessData,
    skills: [
      { name: "Data Cleaning", value: 93 },
      { name: "SQL Transformations", value: 88 },
      { name: "Data Validation", value: 89 },
    ],
  },
  {
    title: "Analyze Data to Answer Questions",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/AWR96KD3SCAD",
    certImage: imgAnalyzeData,
    skills: [
      { name: "Aggregation & Joins", value: 89 },
      { name: "Pivot Tables", value: 90 },
      { name: "Statistical Functions", value: 85 },
    ],
  },
  {
    title: "Share Data Through the Art of Visualization",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/MGQ5JDY3KT5T",
    certImage: imgShareData,
    skills: [
      { name: "Tableau Dashboards", value: 90 },
      { name: "Data Storytelling", value: 92 },
      { name: "Presentation Design", value: 86 },
    ],
  },
  {
    title: "Data Analysis with R Programming",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/T2CJ1NH04SSK",
    certImage: imgRProgramming,
    skills: [
      { name: "R & RStudio", value: 85 },
      { name: "tidyverse / ggplot2", value: 83 },
      { name: "R Markdown Reports", value: 80 },
    ],
  },
  {
    title: "Google Data Analytics Capstone: Complete a Case Study",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/WGVBDT1JWR2L",
    certImage: imgCapstone,
    skills: [
      { name: "Case Study Analysis", value: 91 },
      { name: "Insight Reporting", value: 89 },
      { name: "Portfolio Building", value: 87 },
    ],
  },
  {
    title: "Accelerate Your Job Search with AI",
    issuer: "Google · Coursera",
    date: "Apr 2026",
    verify: "https://coursera.org/verify/FZZLQO754Y6G",
    certImage: imgAccelerateAI,
    skills: [
      { name: "Prompt Engineering", value: 88 },
      { name: "AI Productivity Tools", value: 86 },
      { name: "Personal Branding", value: 84 },
    ],
  },
  {
    title: "AI Workflow: Business Priorities and Data Ingestion",
    issuer: "IBM · Coursera",
    date: "May 2026",
    verify: "https://coursera.org/verify/8NQVAHE4IM08",
    certImage: imgIbm1,
    skills: [
      { name: "AI Business Strategy", value: 87 },
      { name: "Data Ingestion Pipelines", value: 85 },
      { name: "Scientific Thinking", value: 86 },
    ],
  },
  {
    title: "AI Workflow: Feature Engineering and Bias Detection",
    issuer: "IBM · Coursera",
    date: "May 2026",
    verify: "https://coursera.org/verify/LZIY0MB1EGAD",
    certImage: imgIbm2,
    skills: [
      { name: "Feature Engineering", value: 89 },
      { name: "Bias Detection", value: 86 },
      { name: "EDA & Hypothesis Testing", value: 88 },
    ],
  },
  {
    title: "AI Workflow: Machine Learning, Visual Recognition and NLP",
    issuer: "IBM · Coursera",
    date: "May 2026",
    verify: "https://coursera.org/verify/TWALV6UC93W1",
    certImage: imgIbm3,
    skills: [
      { name: "Supervised Learning", value: 88 },
      { name: "Computer Vision", value: 82 },
      { name: "NLP Basics", value: 84 },
    ],
  },
  {
    title: "Deep Learning with Keras and TensorFlow",
    issuer: "IBM · Coursera",
    date: "Aug 2026",
    verify: "https://coursera.org/verify/DMD8KDWV4WYN",
    certImage: imgKeras,
    skills: [
      { name: "Keras & TensorFlow", value: 87 },
      { name: "CNN & RNN Models", value: 84 },
      { name: "Model Tuning", value: 82 },
    ],
  },
  {
    title: "Python Programming Basics",
    issuer: "ITI · Mahara-Tech (AI Academy)",
    date: "Apr 2026",
    verify: "https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=CVqprmG9k2",
    certImage: imgPythonBasics,
    skills: [
      { name: "Python Syntax", value: 91 },
      { name: "Functions & OOP", value: 85 },
      { name: "Problem Solving", value: 89 },
    ],
  },
  {
    title: "Introduction to Deep Learning",
    issuer: "ITI · Mahara-Tech (AI Academy)",
    date: "May 2026",
    verify: "https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=FWbOW8OnS5",
    certImage: imgIntroDL,
    skills: [
      { name: "Neural Networks", value: 86 },
      { name: "Backpropagation", value: 81 },
      { name: "Activation Functions", value: 83 },
    ],
  },
  {
    title: "Fundamentals of Digital Transformation",
    issuer: "TCEU · Zagazig University (5 Mandatory + 2 Electives: Networks, Mobile App)",
    date: "Sep 2022",
    verify: "https://tceu.zu.edu.eg/",
    certImage: imgDigitalTransformation,
    skills: [
      { name: "Digital Transformation", value: 88 },
      { name: "Computer Networks", value: 84 },
      { name: "Mobile App Basics", value: 80 },
    ],
  },
  {
    title: "Basics of Working on Khamsat",
    issuer: "Khebra · Khamsat",
    date: "Aug 2026",
    verify: khamsatCert,
    certImage: khamsatCert,
    skills: [
      { name: "Freelance Workflow", value: 90 },
      { name: "Client Communication", value: 86 },
      { name: "Service & Proposal Writing", value: 83 },
    ],
  },
];


const CertCard = ({ c, i, verifyLabel, featuredLabel }: { c: Cert; i: number; verifyLabel: string; featuredLabel: string }) => (
  <motion.article
    initial={{ y: 24, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.06, ease: [0.16, 1, 0.3, 1] }}
    className={`glass-card group relative flex h-full flex-col p-5 transition-transform duration-500 hover:scale-[1.02] ${
      c.featured ? "border-ember/40 shadow-ember" : ""
    }`}
  >
    {/* Date badge */}
    <span className="chip absolute right-4 top-4 z-10 bg-surface-elevated/90 text-[11px]">{c.date}</span>

    {/* Certificate preview */}
    <a
      href={c.verify}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${c.title} — ${verifyLabel}`}
      className="block overflow-hidden rounded-xl border border-border/60 bg-white shadow-lg"
    >
      {c.certImage ? (
        <img
          src={c.certImage}
          alt={c.title}
          loading="lazy"
          className="aspect-[4/3] w-full bg-white object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="relative grid aspect-[4/3] w-full place-items-center transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ background: "var(--gradient-card)" }}
        >
          <div className="relative flex flex-col items-center gap-2 px-4 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-elevated text-primary ring-1 ring-primary/25">
              <Award size={22} />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              {c.issuer.split(" · ")[0]}
            </span>
          </div>
        </div>
      )}
    </a>


    {c.featured && (
      <span className="chip mt-4 self-start border-ember/40 text-ember">
        <Star size={12} className="fill-ember text-ember" />
        {featuredLabel}
      </span>
    )}

    <h3 className="mt-4 font-display text-sm font-bold leading-snug text-primary">{c.title}</h3>
    <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>

    <div className="mt-4 flex-1">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Skills Gained
      </p>
      <div className="space-y-2.5">
        {c.skills.map((s) => (
          <div key={s.name}>
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-foreground/90">{s.name}</span>
              <span className="font-medium text-muted-foreground">{s.value}%</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full"
                style={{ background: "var(--gradient-primary)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-4 border-t border-border/50 pt-3">
      <a
        href={c.verify}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-primary/80"
      >
        {verifyLabel} <ExternalLink size={12} />
      </a>
    </div>
  </motion.article>
);

const FeaturedCert = ({ c, verifyLabel, featuredLabel, viewCertificateLabel }: { c: Cert; verifyLabel: string; featuredLabel: string; viewCertificateLabel: string }) => (
  <motion.article
    initial={{ y: 28, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="glass-card relative mb-8 overflow-hidden border-ember/50 p-6 shadow-ember sm:p-8"
  >
    <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "var(--gradient-glow)" }} />

    <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-surface-elevated text-ember ring-1 ring-ember/35">
        <Award size={30} />
      </span>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <span className="chip border-ember/40 text-ember">
            <Star size={12} className="fill-ember text-ember" />
            {featuredLabel}
            <Star size={12} className="fill-ember text-ember" />
          </span>
          <span className="chip bg-surface-elevated/90 text-[11px]">{c.date}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold leading-tight text-primary sm:text-2xl">{c.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
        {c.description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/85">{c.description}</p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {(c.featuredTags ?? c.skills.map((s) => s.name)).map((tag) => (
            <span key={tag} className="chip text-[11px]">{tag}</span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <a
            href={c.verify}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ember transition-colors hover:text-ember/80"
          >
            {verifyLabel} <ExternalLink size={14} />
          </a>
          {c.certificatePdf && (
            <a
              href={c.certificatePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ember transition-colors hover:text-ember/80"
            >
              {viewCertificateLabel} <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.article>
);

export const Certifications = () => {
  const { t } = useLang();
  const featured = certificates.filter((c) => c.featured);
  const rest = certificates.filter((c) => !c.featured);

  return (
    <section id="certifications" className="section-pad">
      <div className="container-tight">
        <SectionHeading
          eyebrow={t.certifications.eyebrow}
          title={t.certifications.title}
          description={t.certifications.description}
        />

        {featured.map((c) => (
          <FeaturedCert
            key={c.title}
            c={c}
            verifyLabel={`${t.certifications.verify} →`}
            featuredLabel={t.certifications.featured}
            viewCertificateLabel={t.certifications.viewCertificate}
          />
        ))}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) => (
            <CertCard
              key={c.title}
              c={c}
              i={i}
              verifyLabel={`${t.certifications.verify} →`}
              featuredLabel={t.certifications.featured}
            />
          ))}
        </div>
      </div>
    </section>

  );
};
