import React from "react";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const iconMap = {
  "web-dev": <CodeRoundedIcon />,
  "ui-design": <DevicesRoundedIcon />,
  ecommerce: <StorefrontRoundedIcon />,
};

const ServiceBox = ({ id, title, description, highlights = [], onContact }) => {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-soft">
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition-colors duration-300 group-hover:bg-rose-600 group-hover:text-white">
          {iconMap[id] || <CodeRoundedIcon />}
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        {highlights.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
            {highlights.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-xs font-medium text-slate-700"
              >
                <CheckRoundedIcon
                  sx={{ fontSize: 16 }}
                  className="text-rose-600"
                />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        onClick={onContact}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-rose-600"
      >
        Discuss a project
        <ArrowForwardRoundedIcon
          sx={{ fontSize: 16 }}
          className="transition-transform group-hover:translate-x-1"
        />
      </button>
    </div>
  );
};

export default ServiceBox;
