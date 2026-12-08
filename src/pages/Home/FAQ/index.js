import React, { useState } from "react";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { faqData } from "../../../constant/sampleData";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="faq"
      className="border-t border-slate-100 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Common Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Quick answers about availability, preferred engineering stack,
              and how we can collaborate on your team or project.
            </p>

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              Ask a specific question
              <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
            </button>
          </div>

          {/* Right Column Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-rose-200 bg-rose-50/30"
                      : "border-slate-200/80 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left focus:outline-none"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {item.question}
                    </span>
                    <ExpandMoreRoundedIcon
                      className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-rose-600" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
