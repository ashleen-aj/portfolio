import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { aboutContent } from "../data/portfolio";
import { staggerContainer, fadeInUp } from "../utils/animations";
import {
  HiOutlineAcademicCap,
  HiOutlineCode,
  HiOutlineLightningBolt,
  HiOutlineUser,
} from "react-icons/hi";

const cardIcons = [HiOutlineUser, HiOutlineAcademicCap, HiOutlineLightningBolt, HiOutlineCode];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28" aria-labelledby="about-heading">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Get to Know Me"
          subtitle="A passionate student on a journey to become a skilled web developer."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-base mx-auto mb-12 max-w-4xl p-8 text-center md:p-10"
        >
          <p id="about-heading" className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {aboutContent.summary}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {aboutContent.cards.map((card, index) => {
            const Icon = cardIcons[index];
            return (
              <motion.div
                key={card.title}
                variants={fadeInUp}
                custom={index * 0.1}
                whileHover={{ y: -4 }}
                className="card-base group p-6 transition-shadow hover:shadow-lg md:p-8"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-100 text-navy-700 transition-colors group-hover:bg-navy-700 group-hover:text-white dark:bg-navy-800 dark:text-navy-200 dark:group-hover:bg-navy-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
