import React from "react";
import { skillCategories } from "../../../constant/sampleData";
import SkillBox from "../../../components/SkillBox";

const Skills = () => {
  return (
    <section
      id="skills"
      className="border-y border-slate-100 bg-slate-50/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Technical Stack &amp; Tools
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Technologies I use regularly to design user interfaces, build RESTful
            backends, and ship production web applications.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card"
            >
              <h3 className="text-lg font-bold text-slate-900">
                {group.category}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <SkillBox
                    key={skill.name}
                    title={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
