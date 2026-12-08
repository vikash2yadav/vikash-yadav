import React from "react";
import CallIcon from "@mui/icons-material/Call";
import MailIcon from "@mui/icons-material/Mail";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import { profileInfo } from "../../constant/sampleData";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Services", id: "service" },
  { label: "Workflow", id: "process" },
  { label: "Projects", id: "project" },
  { label: "Articles", id: "blog" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Bio */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white font-mono text-sm font-bold text-slate-950">
                {profileInfo.initials}
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                {profileInfo.name}
              </span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Full-Stack Web Developer building responsive interfaces and
              scalable Node.js backends. Focused on clean architecture, clarity,
              and reliable delivery.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-rose-500 hover:text-white"
              >
                <GitHubIcon fontSize="small" />
              </a>
              <a
                href={`https://wa.me/${profileInfo.rawPhone}?text=${encodeURIComponent(
                  "Hello Vikash!"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-emerald-500 hover:text-white"
              >
                <WhatsAppIcon fontSize="small" />
              </a>
              <a
                href={profileInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-rose-500 hover:text-white"
              >
                <InstagramIcon fontSize="small" />
              </a>
              <a
                href={`mailto:${profileInfo.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-rose-500 hover:text-white"
              >
                <MailIcon fontSize="small" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <LocationOnIcon
                  sx={{ fontSize: 18 }}
                  className="mt-0.5 shrink-0 text-rose-500"
                />
                <span>{profileInfo.fullAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:+91${profileInfo.rawPhone}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <CallIcon sx={{ fontSize: 18 }} className="text-rose-500" />
                  <span>{profileInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profileInfo.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MailIcon sx={{ fontSize: 18 }} className="text-rose-500" />
                  <span>{profileInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profileInfo.name}. All rights reserved.
          </p>
          <p>Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
