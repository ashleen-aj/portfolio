import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { projectFilters, projects } from "../data/portfolio";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="bg-slate-50 py-20 dark:bg-navy-900/50 md:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          subtitle="Real-world projects that demonstrate my skills in web development and problem solving."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectFilters.map((filter) => (
            <motion.button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? "bg-navy-700 text-white shadow-md dark:bg-navy-600"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-navy-300 hover:text-navy-700 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-navy-500 dark:hover:text-white"
              }`}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.label}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-slate-500 dark:text-slate-400">
            No projects found for this filter.
          </p>
        )}
      </div>
    </section>
  );
}
