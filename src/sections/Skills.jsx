import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { skillCategories } from "../data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-50 py-20 dark:bg-navy-900/50 md:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Expertise"
          subtitle="Technologies and competencies I've developed through coursework and hands-on projects."
        />

        <div className="space-y-14">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <h3
                id={catIndex === 0 ? "skills-heading" : undefined}
                className="mb-6 flex items-center gap-3 text-xl font-bold text-navy-900 dark:text-white"
              >
                <span className="h-8 w-1 rounded-full bg-navy-600" aria-hidden="true" />
                {category.category}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.skills.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
