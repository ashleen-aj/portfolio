import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/portfolio";
import { fadeInUp, staggerContainer } from "../utils/animations";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28" aria-labelledby="certifications-heading">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Learning & Credentials"
          subtitle="Continuous learning through structured courses and certifications from IBM and Simplilearn."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.title}
              variants={fadeInUp}
              custom={index * 0.1}
              whileHover={{ y: -6 }}
              className="card-base group flex flex-col p-6 transition-shadow hover:shadow-lg md:p-8"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-100 text-navy-700 transition-colors group-hover:bg-navy-700 group-hover:text-white dark:bg-navy-800 dark:text-navy-200 dark:group-hover:bg-navy-600">
                  <HiOutlineBadgeCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-semibold text-navy-700 dark:bg-navy-800 dark:text-navy-200">
                  {cert.date}
                </span>
              </div>
              <h3
                id={index === 0 ? "certifications-heading" : undefined}
                className="text-lg font-bold text-navy-900 dark:text-white"
              >
                {cert.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-navy-600 dark:text-navy-300">{cert.issuer}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {cert.description}
              </p>
              {cert.linkedin && (
                <a
                  href={cert.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy-700 transition-colors hover:text-navy-900 dark:text-navy-300 dark:hover:text-white"
                >
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                  View on LinkedIn
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
