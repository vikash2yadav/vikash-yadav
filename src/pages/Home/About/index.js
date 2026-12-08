import React from "react";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import {
  aboutHighlights,
  educationDetails,
  profileInfo,
} from "../../../constant/sampleData";

const About = () => {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Background
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            About Me &amp; Education
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Combining formal computer applications training with hands-on full-stack
            development to deliver reliable, user-friendly web software.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Bio & Engineering Principles */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-4">
              {aboutHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 transition-colors hover:border-slate-300 hover:bg-white"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircleOutlineRoundedIcon
                      fontSize="small"
                      className="mt-0.5 shrink-0 text-rose-600"
                    />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={profileInfo.cvPath}
                download={profileInfo.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-rose-600"
              >
                <DownloadRoundedIcon fontSize="small" />
                Download Full Resume
              </a>
              <span className="text-sm font-medium text-slate-500">
                4+ completed full-stack &amp; frontend projects
              </span>
            </div>
          </div>

          {/* Right Column: Academic Timeline */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-800">
              <SchoolOutlinedIcon fontSize="small" className="text-rose-600" />
              Academic Timeline
            </div>

            <div className="relative space-y-6 border-l-2 border-slate-200 pl-6">
              {educationDetails.map((edu) => (
                <div key={edu.degree} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-rose-600 bg-white" />
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-rose-600">
                        {edu.period}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-slate-700">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {edu.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
