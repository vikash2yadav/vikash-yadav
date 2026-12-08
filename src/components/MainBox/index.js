import React, { useEffect, useState } from "react";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { profileInfo } from "../../constant/sampleData";

import styled, { keyframes } from "styled-components";
import Button from "../Button";
// import profileImg from "../../vikash.png";

const words = [
  "Vikash Yadav",
  "Developer",
  "Programmer",
 // "Android Developer",
  "Coder",
];

// cursor blink
const blink = keyframes`
  50% { opacity: 0; }
`;

const TypingText = styled.h2`
  font-size: 3rem;
  font-weight: 700;
  color: #dc2626;
  display: inline-flex;
  align-items: center;

  span {
    margin-left: 5px;
    width: 2px;
    height: 1em;
    background: currentColor;
    animation: ${blink} 1s infinite;
  }
`;

const MainBox = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileInfo.roleTitles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById("project");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50/90 via-white to-white"
    >
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 md:grid-cols-12 md:py-24 lg:py-28">
        {/* Left Content */}
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {profileInfo.availability}
          </div>

          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {profileInfo.name}
          </h1>

          <div className="mt-3 flex min-h-[2rem] items-center font-mono text-base font-medium text-slate-700 sm:text-lg">
            <span>{profileInfo.roleTitles[roleIndex]}</span>
            <span className="cursor-blink ml-1 inline-block h-5 w-0.5 bg-rose-600" />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {profileInfo.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-rose-600"
            >
              View Projects
              <ArrowForwardRoundedIcon fontSize="small" />
            </button>

            <a
              href={profileInfo.cvPath}
              download={profileInfo.cvFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-slate-50"
            >
              <DownloadRoundedIcon fontSize="small" />
              Download CV
            </a>
          </div>

          {/* Meta & Social Row */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/70 pt-6 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <LocationOnOutlinedIcon sx={{ fontSize: 18 }} className="text-slate-400" />
              {profileInfo.location}
            </span>

            <div className="flex items-center gap-2.5">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-900"
              >
                <GitHubIcon sx={{ fontSize: 18 }} />
              </a>
              <a
                href={`mailto:${profileInfo.email}`}
                aria-label="Send Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-rose-600 hover:text-rose-600"
              >
                <MailOutlineRoundedIcon sx={{ fontSize: 18 }} />
              </a>
              <a
                href={`https://wa.me/${profileInfo.rawPhone}?text=${encodeURIComponent(
                  "Hello Vikash, I came across your portfolio."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-emerald-600 hover:text-emerald-600"
              >
                <WhatsAppIcon sx={{ fontSize: 18 }} />
              </a>
              <a
                href={profileInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-pink-600 hover:text-pink-600"
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Portrait Frame */}
        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-rose-100 via-slate-100 to-rose-50 opacity-80 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-soft">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src="/vikash.png"
                  alt="Vikash Yadav"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="text-sm font-bold text-slate-900">{profileInfo.name}</p>
                  <p className="text-xs text-slate-500">MERN Stack Developer</p>
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                  Js (React · Node)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainBox;
