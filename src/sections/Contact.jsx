import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import { personalInfo } from "../data/portfolio";
import { fadeInUp } from "../utils/animations";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.subject.trim()) {
    errors.subject = "Subject is required";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: "error", message: "Please fix the errors below and try again." });
      return;
    }

    setErrors({});
    setStatus({
      type: "success",
      message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
    });
    setForm(initialForm);
  };

  const contactDetails = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: FaGithub,
      label: "GitHub",
      value: "github.com/ashleenaj",
      href: personalInfo.github,
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/ashleen-a-j-0940a3373",
      href: personalInfo.linkedin,
    },
  ];

  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder-slate-400 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-slate-700 dark:bg-navy-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-navy-400";

  return (
    <section id="contact" className="py-20 md:py-28" aria-labelledby="contact-heading">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Have a question or opportunity? I'd love to hear from you."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={0}
            className="lg:col-span-2"
          >
            <div className="card-base h-full p-8">
              <h3 id="contact-heading" className="text-xl font-bold text-navy-900 dark:text-white">
                Contact Details
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Feel free to reach out through any of the channels below. I typically respond within 24–48 hours.
              </p>

              <ul className="mt-8 space-y-5">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-slate-50 dark:hover:bg-navy-800/50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-700 group-hover:bg-navy-700 group-hover:text-white dark:bg-navy-800 dark:text-navy-200 dark:group-hover:bg-navy-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {label}
                        </p>
                        <p className="text-sm font-medium text-navy-800 dark:text-white">{value}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl bg-navy-50 p-4 dark:bg-navy-800/50">
                <div className="flex items-center gap-2 text-sm text-navy-700 dark:text-navy-200">
                  <FaMapMarkerAlt className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open to remote & on-site opportunities</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={0.15}
            onSubmit={handleSubmit}
            noValidate
            className="card-base p-8 lg:col-span-3"
          >
            <h3 className="text-xl font-bold text-navy-900 dark:text-white">Send a Message</h3>

            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className={`mt-4 rounded-xl px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                    : "bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                }`}
              >
                {status.message}
              </motion.div>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-slate-200">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`${inputClasses} ${errors.name ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-slate-200">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`${inputClasses} ${errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                  placeholder="you@email.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-slate-200">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className={`${inputClasses} ${errors.subject ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                placeholder="What's this about?"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-slate-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClasses} resize-none ${errors.message ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                placeholder="Your message..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-700/20 transition-colors hover:bg-navy-800 sm:w-auto dark:bg-navy-600 dark:hover:bg-navy-500"
            >
              <HiOutlineMail className="h-5 w-5" aria-hidden="true" />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
