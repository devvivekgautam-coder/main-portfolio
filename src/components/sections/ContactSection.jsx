import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiLoader,
  FiMail,
  FiMapPin,
  FiSend,
} from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({ reducedMotion }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef, reducedMotion);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: payload.name,
            from_email: payload.email,
            subject: payload.subject,
            message: payload.message,
            to_email: PROFILE.email,
          },
          { publicKey }
        );
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
            _subject: `Portfolio Inquiry: ${payload.subject}`,
            _template: 'table',
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || (data.success !== true && data.success !== 'true')) {
          throw new Error(data.message || 'Unable to deliver message through form service.');
        }
      }

      setStatus({
        type: 'success',
        message: `Thank you, ${payload.name}. Your message has been sent to ${PROFILE.email}.`,
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Message delivery could not be completed right now. You can reach me directly via email below.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Contact'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-x-clip py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Exceptional"
          description="Have a project idea, collaboration inquiry, or question? Send a message or connect directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="gsap-reveal flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
            <TiltCard maxTilt={5} className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#FFD700]/35 bg-[#FFD700]/10 text-[#FFD700] sm:h-12 sm:w-12">
                  <FiMail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code text-xs tracking-wider text-zinc-400 uppercase">
                    Email Contact
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate font-display text-base font-semibold text-white transition-colors hover:text-[#FFD700] sm:text-lg"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C0C0C0]/35 bg-[#C0C0C0]/10 text-[#E5E7EB] sm:h-12 sm:w-12">
                  <FiGithub className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code text-xs tracking-wider text-zinc-400 uppercase">
                    GitHub Profile
                  </p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block truncate font-display text-base font-semibold text-white transition-colors hover:text-[#FFD700] sm:text-lg"
                  >
                    github.com/devvivekgautam-coder
                  </a>
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#FFD700]/35 bg-[#FFD700]/10 text-[#FFD700] sm:h-12 sm:w-12">
                  <FiLinkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code text-xs tracking-wider text-zinc-400 uppercase">
                    LinkedIn Profile
                  </p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block truncate font-display text-base font-semibold text-white transition-colors hover:text-[#C0C0C0] sm:text-lg"
                  >
                    Vivek Gautam on LinkedIn
                  </a>
                </div>
              </div>
            </TiltCard>

            <div className="glass-panel rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <FiMapPin className="h-4 w-4 shrink-0 text-[#FFD700]" />
                <span>Based in {PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="gsap-reveal min-w-0 lg:col-span-7">
            <div className="glass-panel rounded-3xl p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium tracking-wider text-zinc-300 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/85 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FFD700] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium tracking-wider text-zinc-300 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/85 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FFD700] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium tracking-wider text-zinc-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project collaboration or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/85 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FFD700] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium tracking-wider text-zinc-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950/85 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FFD700] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#FACC15] to-[#B8860B] px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(255,215,0,0.3)] transition-all hover:shadow-[0_0_38px_rgba(255,215,0,0.48)] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <FiLoader className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <p>{status.message}</p>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <div className="flex items-start gap-3">
                      <FiAlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                      <p>{status.message}</p>
                    </div>
                    <a
                      href={mailtoFallback}
                      className="ml-8 inline-flex w-fit items-center gap-1.5 font-semibold text-[#FFD700] underline underline-offset-4 hover:text-[#FFED9C]"
                    >
                      <FiMail className="h-4 w-4" />
                      <span>Open in your default email app</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
