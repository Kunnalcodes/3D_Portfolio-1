import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { personalInfo } from "../constants";
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";

const ContactPage = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", message: "Please complete Name, Email, and Message." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_2ks6e6j";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_hdc7f69";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "cDto7HCJE_lR5lZIG";

    emailjs
      .send(
        serviceId,
        templateId,
        {
          name: form.name,
          from_name: form.name,
          to_name: personalInfo.name,
          email: form.email,
          from_email: form.email,
          to_email: personalInfo.email,
          reply_to: form.email,
          subject: form.subject || "Portfolio Contact Inquiry",
          message: form.message,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatus({ type: "success", message: "Message sent. I will reply soon." });
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        () => {
          setLoading(false);
          setStatus({
            type: "error",
            message: "Could not send automatically. Use the email link below instead.",
          });
        }
      );
  };

  const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;

  return (
    <div className='max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-12'>
      <div className='max-w-2xl space-y-3'>
        <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest'>Contact</p>
        <h1 className='text-3xl sm:text-4xl font-extrabold text-[#F5F3F7] tracking-tight'>
          Get in touch
        </h1>
        <p className='text-base text-[#9E96A6] leading-relaxed'>
          Reach out for full-stack developer roles, project work, or technical discussions.
        </p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <a
          href={`mailto:${personalInfo.email}`}
          className='card-interactive rounded-xl p-5 space-y-2'
        >
          <Mail className='w-5 h-5 text-[#D6A8D8]' />
          <p className='text-xs font-mono text-[#71717A] uppercase'>Email</p>
          <p className='text-sm font-medium text-[#F5F3F7] truncate'>{personalInfo.email}</p>
        </a>

        <a
          href={personalInfo.github}
          target='_blank'
          rel='noopener noreferrer'
          className='card-interactive rounded-xl p-5 space-y-2'
        >
          <GithubIcon className='w-5 h-5 text-[#D6A8D8]' />
          <p className='text-xs font-mono text-[#71717A] uppercase'>GitHub</p>
          <p className='text-sm font-medium text-[#F5F3F7] inline-flex items-center gap-1'>
            @Kunnalcodes <ArrowUpRight className='w-3.5 h-3.5' />
          </p>
        </a>

        <a
          href={personalInfo.linkedin}
          target='_blank'
          rel='noopener noreferrer'
          className='card-interactive rounded-xl p-5 space-y-2'
        >
          <LinkedinIcon className='w-5 h-5 text-[#D6A8D8]' />
          <p className='text-xs font-mono text-[#71717A] uppercase'>LinkedIn</p>
          <p className='text-sm font-medium text-[#F5F3F7] inline-flex items-center gap-1'>
            Kunal Sharma <ArrowUpRight className='w-3.5 h-3.5' />
          </p>
        </a>
      </div>

      <div className='card-surface rounded-2xl p-6 sm:p-8 max-w-2xl space-y-5'>
        <h2 className='text-lg font-bold text-[#F5F3F7]'>Send a message</h2>

        {status.message && (
          <div
            className={`p-3.5 rounded-lg border text-sm flex items-center gap-2.5 ${
              status.type === "success"
                ? "bg-[#D6A8D8]/10 border-[#D6A8D8]/30 text-[#F5F3F7]"
                : "bg-amber-500/10 border-amber-500/30 text-[#F5F3F7]"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className='w-4 h-4 text-[#D6A8D8] shrink-0' />
            ) : (
              <AlertCircle className='w-4 h-4 text-amber-400 shrink-0' />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} className='space-y-4'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label htmlFor='contact-name' className='block text-xs font-mono text-[#9E96A6] mb-1.5'>
                Name *
              </label>
              <input
                id='contact-name'
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                required
                className='w-full px-3.5 py-2.5 rounded-lg bg-[#0C0B0E] border border-[#2A2630] text-sm text-[#F5F3F7] focus:border-[#D6A8D8]'
              />
            </div>
            <div>
              <label htmlFor='contact-email' className='block text-xs font-mono text-[#9E96A6] mb-1.5'>
                Email *
              </label>
              <input
                id='contact-email'
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                required
                className='w-full px-3.5 py-2.5 rounded-lg bg-[#0C0B0E] border border-[#2A2630] text-sm text-[#F5F3F7] focus:border-[#D6A8D8]'
              />
            </div>
          </div>

          <div>
            <label htmlFor='contact-subject' className='block text-xs font-mono text-[#9E96A6] mb-1.5'>
              Subject
            </label>
            <input
              id='contact-subject'
              type='text'
              name='subject'
              value={form.subject}
              onChange={handleChange}
              className='w-full px-3.5 py-2.5 rounded-lg bg-[#0C0B0E] border border-[#2A2630] text-sm text-[#F5F3F7] focus:border-[#D6A8D8]'
            />
          </div>

          <div>
            <label htmlFor='contact-message' className='block text-xs font-mono text-[#9E96A6] mb-1.5'>
              Message *
            </label>
            <textarea
              id='contact-message'
              rows={5}
              name='message'
              value={form.message}
              onChange={handleChange}
              required
              className='w-full px-3.5 py-2.5 rounded-lg bg-[#0C0B0E] border border-[#2A2630] text-sm text-[#F5F3F7] resize-none focus:border-[#D6A8D8]'
            />
          </div>

          <div className='flex flex-wrap items-center gap-3'>
            <button
              type='submit'
              disabled={loading}
              className='px-5 py-2.5 rounded-lg bg-[#D6A8D8] hover:bg-[#E6C6E8] text-[#0C0B0E] font-semibold text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60'
            >
              <Send className='w-4 h-4' />
              <span>{loading ? "Sending..." : "Send Message"}</span>
            </button>

            <a
              href={mailtoLink}
              className='px-4 py-2.5 rounded-lg bg-[#1C1920] hover:bg-[#2A2630] text-[#DDD6E3] border border-[#2A2630] text-sm font-mono inline-flex items-center gap-1.5 transition-colors'
            >
              <span>Open Mail App</span>
              <ArrowUpRight className='w-3.5 h-3.5' />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
