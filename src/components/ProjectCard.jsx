import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaStar } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className={`card-base group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-xl hover:shadow-navy-900/10 dark:hover:shadow-black/30 ${
        project.featured ? "ring-2 ring-navy-500/30 dark:ring-navy-400/30" : ""
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={`${project.name} preview`}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {project.featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-700 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            <FaStar className="h-3 w-3" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy-900 dark:text-white">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700 dark:bg-navy-800 dark:text-navy-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-navy-800 transition-colors hover:border-navy-400 hover:bg-navy-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-navy-500 dark:hover:bg-navy-800"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800 dark:bg-navy-600 dark:hover:bg-navy-500"
          >
            <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
