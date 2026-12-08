import React from "react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const BlogBox = ({ image, date, readTime, field, title, description, onRead }) => {
  return (
    <article
      onClick={onRead}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onRead();
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="rounded-md bg-rose-50 px-2 py-0.5 font-semibold text-rose-700">
              {field}
            </span>
            <span>·</span>
            <span>{date}</span>
            {readTime && (
              <>
                <span>·</span>
                <span>{readTime}</span>
              </>
            )}
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-rose-600">
            {title}
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-rose-600">
          Read article
          <ArrowForwardRoundedIcon
            sx={{ fontSize: 16 }}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </article>
  );
};

export default BlogBox;
