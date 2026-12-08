import React from "react";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import SmallBox from "../../../components/smallBox";
import { projectDetail, projectDetailInfo } from "../../../constant/sampleData";

const Works = () => {
  return (
    <section
      id="project"
      className="border-y border-slate-100 bg-slate-50/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Production web applications built with modern React, Node.js, and
              RESTful backend architectures.
            </p>
          </div>
        </div>

        {/* Project Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectDetail.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-soft"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {project.status}
                </span>
              </a>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-600">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-rose-600"
                  >
                    Visit Live Application
                    <OpenInNewRoundedIcon sx={{ fontSize: 16 }} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Highlights Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {projectDetailInfo.map((stat) => (
            <SmallBox
              key={stat.title}
              title={stat.value}
              numericValue={stat.numericValue}
              suffix={stat.suffix}
              description={stat.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
