import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiOutlineArrowDown } from "react-icons/hi";
import { personalInfo } from "../data/portfolio";
import { fadeInUp } from "../utils/animations";
import TypingAnimation from "../components/TypingAnimation";

const socialLinks = [
  { href: personalInfo.github, icon: FaGithub, label: "GitHub profile" },
  { href: personalInfo.linkedin, icon: FaLinkedin, label: "LinkedIn profile" },
  { href: `mailto:${personalInfo.email}`, icon: FaEnvelope, label: "Send email" },
];

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900 md:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-navy-200/30 blur-3xl dark:bg-navy-700/20" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-slate-200/40 blur-3xl dark:bg-navy-800/30" />
      </div>

      <div className="section-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.p
              variants={fadeInUp}
              custom={0}
              className="mb-4 inline-flex items-center rounded-full border border-navy-200 bg-white px-4 py-1.5 text-sm font-medium text-navy-700 shadow-sm dark:border-navy-700 dark:bg-navy-900 dark:text-navy-200"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeInUp}
              custom={0.1}
              className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              custom={0.2}
              className="mt-4 text-xl font-medium text-navy-700 dark:text-navy-300"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              variants={fadeInUp}
              custom={0.25}
              className="mt-2 text-lg text-slate-600 dark:text-slate-400"
            >
              I am a{" "}
              <TypingAnimation
                words={personalInfo.roles}
                className="font-semibold text-navy-700 dark:text-navy-300"
              />
            </motion.p>

            <motion.p
              variants={fadeInUp}
              custom={0.3}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {personalInfo.intro}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              custom={0.4}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.button
                type="button"
                onClick={() => scrollTo("projects")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-navy-700/25 transition-colors hover:bg-navy-800 dark:bg-navy-600 dark:hover:bg-navy-500"
              >
                View Projects
                <HiOutlineArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => scrollTo("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-400 hover:bg-navy-50 dark:border-slate-600 dark:bg-navy-900 dark:text-white dark:hover:border-navy-500 dark:hover:bg-navy-800"
              >
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              custom={0.5}
              className="mt-8 flex items-center gap-4"
            >
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-700 shadow-sm transition-colors hover:border-navy-400 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-navy-500 dark:hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative mx-auto aspect-[4/5] max-w-sm sm:max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-navy-600 to-navy-800 opacity-20 blur-2xl" />
              <div className="card-base relative h-full w-full overflow-hidden rounded-3xl p-2">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src={`${import.meta.env.BASE_URL}${personalInfo.workspaceImage}`}
                    alt={personalInfo.workspaceImageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    width={480}
                    height={600}
                    fetchPriority="high"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-navy-900"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Available for</p>
                <p className="text-sm font-semibold text-navy-800 dark:text-white">Internships</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
