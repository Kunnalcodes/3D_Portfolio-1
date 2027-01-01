import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { personalInfo } from "../constants";
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";

const ContactPage = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields (Name, Email, Message).",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_2ks6e6j";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_hdc7f69";
    const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "cDto7HCJE_lR5lZIG";

    emailjs
      .send(
        serviceId,
        templateId,
        {
          name: form.name,
          from_name: form.name,
          to_name: "Kunal Sharma",
          email: form.email,
          from_email: form.email,
          to_email: "kunaldigitalconnect@gmail.com",
          reply_to: form.email,
          subject: form.subject || "Portfolio Contact Inquiry",
          message: form.message,
        },
        publicKey
      )
      .then(
        () => {
          if (autoReplyTemplateId) {
            emailjs
              .send(
                serviceId,
                autoReplyTemplateId,
                {
                  name: form.name,
                  to_name: form.name,
                  from_name: "Kunal Sharma",
                  email: form.email,
                  to_email: form.email,
                  from_email: "kunaldigitalconnect@gmail.com",
                  reply_to: "kunaldigitalconnect@gmail.com",
                  subject: form.subject || "Portfolio Contact Inquiry",
                  message: form.message,
                },
                publicKey
              )
              .catch((err) => console.warn("Auto-reply transmission error:", err));
          }

          setLoading(false);
          setStatus({
            type: "success",
            message: "Thank you! Your message has been sent successfully. I will get back to you promptly.",
          });
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error("EmailJS Error:", error);
          const errorDetails = error?.text || error?.message || "Unknown error";
          setStatus({
            type: "error",
            message: `EmailJS response: ${errorDetails}. Please ensure template is saved or click 'Send via Mail' to send directly.`,
          });
        }
      );
  };

  const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry from " + (form.name || "Client")
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
  )}`;

  return (
    <div className='relative z-0 bg-[#FFFDFD] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-16'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='max-w-3xl space-y-4'
        >
          <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em]'>
            Initiate Contact
          </p>
          <h1 className='text-3xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight'>
            Have a problem <span className='text-brand-gradient'>worth building</span>?
          </h1>
          <p className='text-slate-600 text-base sm:text-xl leading-relaxed'>
            I&apos;m interested in software engineering opportunities, intelligent systems, full-stack products and security-conscious engineering.
          </p>
        </motion.div>

        {/* Primary Contact Options Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-5'>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            whileHover={{ y: -4 }}
            href={`mailto:${personalInfo.email}`}
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-colors flex flex-col justify-between group'
          >
            <div>
              <div className='w-10 h-10 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 mb-4 group-hover:scale-105 transition-transform'>
                <Mail className='w-5 h-5' />
              </div>
              <span className='text-xs font-mono text-slate-400 uppercase tracking-wider'>Email</span>
              <h3 className='text-base font-bold text-slate-900 group-hover:text-violet-700 transition-colors mt-0.5 truncate'>
                {personalInfo.email}
              </h3>
            </div>
            <span className='text-xs font-mono text-violet-700 mt-4 inline-flex items-center gap-1'>
              Email Me <ArrowUpRight className='w-3.5 h-3.5' />
            </span>
          </motion.a>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            whileHover={{ y: -4 }}
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-pink-300 transition-colors flex flex-col justify-between group'
          >
            <div>
              <div className='w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600 mb-4 group-hover:scale-105 transition-transform'>
                <LinkedinIcon className='w-5 h-5' />
              </div>
              <span className='text-xs font-mono text-slate-400 uppercase tracking-wider'>Professional</span>
              <h3 className='text-base font-bold text-slate-900 group-hover:text-pink-600 transition-colors mt-0.5'>
                LinkedIn Profile
              </h3>
            </div>
            <span className='text-xs font-mono text-pink-600 mt-4 inline-flex items-center gap-1'>
              Connect ↗
            </span>
          </motion.a>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            whileHover={{ y: -4 }}
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-colors flex flex-col justify-between group'
          >
            <div>
              <div className='w-10 h-10 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 mb-4 group-hover:scale-105 transition-transform'>
                <GithubIcon className='w-5 h-5' />
              </div>
              <span className='text-xs font-mono text-slate-400 uppercase tracking-wider'>Code Repositories</span>
              <h3 className='text-base font-bold text-slate-900 group-hover:text-violet-700 transition-colors mt-0.5'>
                @Kunalconnects
              </h3>
            </div>
            <span className='text-xs font-mono text-violet-700 mt-4 inline-flex items-center gap-1'>
              View Repositories ↗
            </span>
          </motion.a>
        </div>

        {/* Contact Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className='max-w-3xl p-8 sm:p-12 rounded-3xl obsidian-card border border-slate-200 space-y-6'
        >
          <div>
            <h2 className='text-2xl font-bold text-slate-900'>Send a direct message</h2>
            <p className='text-slate-600 text-sm mt-1'>
              Fill out the form below to dispatch an automated email via EmailJS or send directly via your mail client.
            </p>
          </div>

          {status.message && (
            <div
              className={`p-4 rounded-xl flex items-start justify-between gap-3 text-xs sm:text-sm ${
                status.type === "success"
                  ? "bg-violet-50 border border-violet-200 text-violet-900"
                  : "bg-pink-50 border border-pink-200 text-pink-900"
              }`}
            >
              <div className='flex items-start gap-2.5'>
                {status.type === "success" ? (
                  <CheckCircle2 className='w-4 h-4 mt-0.5 shrink-0 text-violet-600' />
                ) : (
                  <AlertCircle className='w-4 h-4 mt-0.5 shrink-0 text-pink-600' />
                )}
                <span>{status.message}</span>
              </div>

              {status.type === "error" && (
                <a
                  href={mailtoLink}
                  className='px-3 py-1 rounded bg-pink-100 text-pink-900 hover:bg-pink-200 font-semibold shrink-0 text-xs flex items-center gap-1'
                >
                  <span>Send via Mail</span>
                  <ExternalLink className='w-3 h-3' />
                </a>
              )}
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className='space-y-4'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className='block text-xs font-mono text-slate-600 uppercase tracking-wider mb-2'>
                  Your Name *
                </label>
                <input
                  type='text'
                  name='name'
                  value={form.name}
                  onChange={handleChange}
                  placeholder='Name'
                  required
                  className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-pink-400 transition-colors'
                />
              </div>

              <div>
                <label className='block text-xs font-mono text-slate-600 uppercase tracking-wider mb-2'>
                  Your Email *
                </label>
                <input
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='email@domain.com'
                  required
                  className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-pink-400 transition-colors'
                />
              </div>
            </div>

            <div>
              <label className='block text-xs font-mono text-slate-600 uppercase tracking-wider mb-2'>
                Subject
              </label>
              <input
                type='text'
                name='subject'
                value={form.subject}
                onChange={handleChange}
                placeholder='Software Engineering Role / Architecture Collaboration'
                className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-pink-400 transition-colors'
              />
            </div>

            <div>
              <label className='block text-xs font-mono text-slate-600 uppercase tracking-wider mb-2'>
                Message *
              </label>
              <textarea
                rows={5}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='Tell me about the engineering challenge or opportunity...'
                required
                className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-pink-400 transition-colors resize-none'
              />
            </div>

            <div className='flex flex-wrap items-center gap-3 pt-2'>
              <button
                type='submit'
                disabled={loading}
                className='px-8 py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm flex items-center gap-2 shadow-pink-sm transition-all disabled:opacity-50'
              >
                {loading ? (
                  <span>Sending via EmailJS...</span>
                ) : (
                  <>
                    <Send className='w-4 h-4' />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <a
                href={mailtoLink}
                className='px-5 py-3.5 rounded-xl bg-white hover:bg-violet-50 text-slate-700 hover:text-violet-800 border border-slate-200 text-xs sm:text-sm font-mono transition-colors flex items-center gap-1.5'
              >
                <span>Direct Mail Client</span>
                <ArrowUpRight className='w-3.5 h-3.5' />
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
