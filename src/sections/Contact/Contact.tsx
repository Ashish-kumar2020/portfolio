
import { useState, type ChangeEvent, type FormEvent } from "react";

import {
  ArrowUpRight,
  Copy,
  Check,
  Send,
  MapPin,
} from "lucide-react";

import {
  SiGithub,
  SiLinkerd,
  SiLeetcode,
  SiX,
} from "react-icons/si";

const contactDetails = {
  email: "ashish@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  leetcode: "https://leetcode.com/yourusername",
  twitter: "https://twitter.com/yourusername",
};

const socialLinks = [
  {
    label: "GitHub",
    href: contactDetails.github,
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: contactDetails.linkedin,
    icon: SiLinkerd,
  },
  {
    label: "LeetCode",
    href: contactDetails.leetcode,
    icon: SiLeetcode,
  },
  {
    label: "X",
    href: contactDetails.twitter,
    icon: SiX,
  },
];

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "error">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.location.href = `mailto:${contactDetails.email}`;
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setStatus("idle");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your backend or email service here.
    setStatus("error");
  };

  const inputClasses =
    "w-full rounded-xl border border-[#E9E1DA] bg-white px-4 py-3 text-sm text-[#30251F] outline-none transition-all placeholder:text-[#A49A91] focus:border-[#A68A76] focus:ring-2 focus:ring-[#F5E9E1]";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#FFFCFA] py-16 sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-100 w-100 rounded-full bg-[#F7EDE5]/40 blur-3xl" />

      <div className="mx-auto w-full max-w-375 px-5 sm:px-8 lg:px-14">
        {/* Section heading */}
        <header className="mb-10 sm:mb-12">
          <div className="flex items-center gap-5">
            <span className="text-xs font-bold tracking-[0.25em] text-primary">
              CONTACT
            </span>

            <span className="h-0.5 w-15 bg-secondary" />
          </div>

          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.045em] text-text sm:text-5xl">
            Let's <span className="text-secondary">Connect</span>
          </h2>

          <p className="mt-3 max-w-162.5 text-[15px] leading-[1.65] text-[#524943] sm:text-base">
            Have an interesting project or opportunity in mind?
            I'd love to hear about it. Let's connect and build
            something meaningful together.
          </p>
        </header>

        {/* Contact content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left: Contact information */}
          <div className="flex flex-col">
            {/* Availability */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E9E1DA] bg-white px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#70A481] opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#609A72]" />
              </span>

              <span className="text-xs font-medium text-[#486D55]">
                Available for opportunities
              </span>
            </div>

            <h3 className="mt-7 max-w-112.5 text-3xl font-bold leading-[1.2] tracking-[-1px] text-text sm:text-4xl">
              Let's build something
              <span className="text-secondary"> great together.</span>
            </h3>

            <p className="mt-4 max-w-110 text-sm leading-7 text-[#524943] sm:text-base">
              I'm interested in full-stack development, AI-powered
              products, frontend engineering and challenging
              engineering problems.
            </p>

            {/* Email */}
            <div className="mt-9">
              <p className="mb-3 text-xs font-bold tracking-[0.15em] text-secondary">
                DROP ME AN EMAIL
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="break-all text-lg font-semibold tracking-tight text-primary transition-colors hover:text-[#8B654B] sm:text-xl"
                >
                  {contactDetails.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E9E1DA] bg-white text-secondary transition-colors hover:bg-[#F5E9E1]"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#81766E]">
                {copied ? "Email copied!" : "Feel free to reach out anytime."}
              </p>
            </div>

            {/* Location */}
            <div className="mt-7 flex items-center gap-2 text-sm text-secondary">
              <MapPin size={16} />
              <span>India · Open to remote opportunities</span>
            </div>

            {/* Social links */}
            <div className="mt-9">
              <p className="mb-4 text-xs font-bold tracking-[0.15em] text-secondary">
                FIND ME AROUND THE WEB
              </p>

              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E9E1DA] bg-white px-4 py-2.5 text-xs font-medium text-primary transition-all hover:border-[#BDA38F] hover:bg-[#F8F1EB]"
                    >
                      <Icon size={15} />
                      {social.label}
                      <ArrowUpRight size={12} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="rounded-[22px] border border-[#E9E1DA] bg-white/85 p-5 sm:p-7 lg:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold tracking-tight text-text sm:text-2xl">
                Send me a message
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#81766E]">
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold text-primary"
                  >
                    Your name <span className="text-[#A36E54]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    maxLength={100}
                    autoComplete="name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold text-primary"
                  >
                    Email address <span className="text-[#A36E54]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    maxLength={254}
                    autoComplete="email"
                    className={inputClasses}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold text-primary"
                >
                  Subject <span className="text-[#A36E54]">*</span>
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Let's discuss an opportunity"
                  required
                  maxLength={150}
                  className={inputClasses}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold text-primary"
                >
                  Your message <span className="text-[#A36E54]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your project or opportunity..."
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  className={`${inputClasses} resize-y`}
                />
              </div>

              {/* Status */}
              {status === "error" && (
                <p role="alert" className="text-sm text-[#BA1A1A]">
                  Message could not be sent. The contact API hasn't
                  been connected yet. Please email me directly.
                </p>
              )}

              {/* Submit */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#76533F] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
                >
                  <Send size={16} />
                  Send Message
                  <ArrowUpRight size={15} />
                </button>

                <span className="text-xs text-[#81766E]">
                  I'll get back to you as soon as possible.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
