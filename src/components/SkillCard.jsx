import { motion } from "framer-motion";
import {
  FaCss3Alt,
  FaDatabase,
  FaGithub,
  FaHtml5,
  FaJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiC,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  HiOutlineLightBulb,
  HiOutlineSearchCircle,
  HiOutlineSparkles,
  HiOutlineDeviceMobile,
} from "react-icons/hi";

const iconMap = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: FaJs,
  react: FaReact,
  c: SiC,
  python: FaPython,
  database: FaDatabase,
  github: FaGithub,
  vscode: VscVscode,
  responsive: HiOutlineDeviceMobile,
  problem: HiOutlineLightBulb,
  analyse: HiOutlineSearchCircle,
  impact: HiOutlineSparkles,
};

const colorMap = {
  html: "text-orange-500",
  css: "text-blue-500",
  javascript: "text-yellow-500",
  react: "text-cyan-500",
  c: "text-slate-600 dark:text-slate-300",
  python: "text-blue-400",
  database: "text-emerald-500",
  github: "text-slate-800 dark:text-white",
  vscode: "text-blue-600",
  responsive: "text-violet-500",
  problem: "text-amber-500",
  analyse: "text-rose-500",
  impact: "text-teal-500",
};

export default function SkillCard({ skill, index }) {
  const Icon = iconMap[skill.icon] ?? HiOutlineSparkles;
  const iconColor = colorMap[skill.icon] ?? "text-navy-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="card-base group p-5 transition-shadow hover:shadow-lg hover:shadow-navy-900/5 dark:hover:shadow-black/20"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 transition-colors group-hover:bg-navy-50 dark:bg-navy-800 dark:group-hover:bg-navy-700">
          <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden="true" />
        </div>
        <div>
          <h4 className="font-semibold text-navy-900 dark:text-white">{skill.name}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">{skill.level}% proficiency</p>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-navy-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-navy-600 to-navy-400"
          role="progressbar"
          aria-valuenow={skill.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${skill.name} proficiency`}
        />
      </div>
    </motion.div>
  );
}
