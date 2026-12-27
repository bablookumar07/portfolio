
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactDetails = [
  {
    title: "Email Me",
    value: "01vaasu2003@gmail.com",
    href: "mailto:01vaasu2003@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    value: "Explore my projects",
    href: "https://github.com/bablookumar07",
    icon: FaGithub,
  },
  {
    title: "LinkedIn",
    value: "Let's connect professionally",
    href: "https://www.linkedin.com/in/bablookumar2005/",
    icon: FaLinkedin,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const recipient = "your-email@example.com";

    const emailBody = [
      `Name: ${name}`,
      `Sender Email: ${email}`,
      "",
      message,
    ].join("\n");

    const mailtoLink =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-zinc-500/20 bg-zinc-900/60 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-2 text-sm font-medium text-purple-300">
            <MessageCircle size={16} />
            Get In Touch
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Great
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Have a project idea, an opportunity, or just want to connect?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left: Contact Details */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-white">
                Let's Connect
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                I'm open to software development opportunities, collaborations
                and meaningful conversations about technology.
              </p>

              <div className="mt-8 space-y-4">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");

                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-xl border border-zinc-500/15 bg-zinc-500/[0.03] p-4 transition hover:border-brand-purple/40 hover:bg-purple-500/5"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                        <Icon size={21} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-zinc-100">
                          {item.title}
                        </span>

                        <span className="mt-1 block break-words text-xs text-zinc-400">
                          {item.value}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-zinc-500 transition group-hover:text-purple-300"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-zinc-500/15 pt-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                  <MapPin size={17} className="text-purple-300" />
                  Location
                </div>

                <p className="mt-2 pl-6 text-sm text-zinc-400">
                  Noida, Uttar Pradesh, India
                </p>

                <p className="mt-5 text-xs leading-6 text-zinc-500">
                  Open to entry-level software development roles and
                  suitable internship opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] p-6 sm:p-8"
            >
              <h3 className="text-2xl font-bold text-white">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm text-zinc-400">
                Fill out the form below to start a conversation.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-zinc-200"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-zinc-200"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-medium text-zinc-200"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  maxLength={150}
                  required
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-zinc-200"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  maxLength={5000}
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Validation Error */}
              {error && (
                <p role="alert" className="mt-4 text-sm text-red-400">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 sm:w-auto"
              >
                <Send size={17} />
                Send Message
                <ArrowUpRight size={16} />
              </button>

              <p className="mt-4 text-xs leading-6 text-zinc-500">
                Submitting opens your default email application with the
                message prepared. You will need to send the email from there.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-500">
          <CheckCircle2 size={16} className="text-purple-300" />
          Thanks for visiting my portfolio.
        </div>
      </div>
    </section>
  );
}

export default Contact;
