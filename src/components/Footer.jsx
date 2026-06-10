import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { footerLinks, personalInfo } from "../data/portfolio";

const socialLinks = [
  { href: personalInfo.github, icon: FaGithub, label: "GitHub" },
  { href: personalInfo.linkedin, icon: FaLinkedin, label: "LinkedIn" },
  { href: `mailto:${personalInfo.email}`, icon: FaEnvelope, label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="section-container py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">Ashleen AJ</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Student & aspiring web developer building modern, user-focused digital experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-300">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-slate-600 transition-colors hover:text-navy-700 dark:text-slate-400 dark:hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-300">
              Connect
            </h4>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-700 transition-colors hover:border-navy-400 hover:bg-navy-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-navy-500 dark:hover:bg-navy-900"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-center sm:flex-row sm:text-left dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {currentYear} Ashleen AJ. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Designed &amp; Developed by <span className="font-semibold text-navy-700 dark:text-navy-300">ASHLEEN AJ</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
