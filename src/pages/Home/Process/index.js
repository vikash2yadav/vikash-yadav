import React from "react";
import { processSteps } from "../../../constant/sampleData";

const Process = () => {
  return (
    <section id="process" className="bg-slate-950 py-20 text-white lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
            Workflow
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How I Take Ideas to Production
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A structured, transparent engineering workflow that keeps projects
            predictable from initial scope to live deployment.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50 hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-rose-500">
                    {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-slate-700 transition-colors group-hover:bg-rose-500" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Output:{" "}
                  <span className="text-slate-200">{item.deliverable}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
