import React from "react";

const SkillBox = ({ title, level }) => {
  const isCore = level === "Core";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
        isCore
          ? "border-slate-200 bg-slate-900 text-white"
          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-200 hover:bg-rose-50/60"
      }`}
    >
      <span>{title}</span>
    </span>
  );
};

export default SkillBox;
