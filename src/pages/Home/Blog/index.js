import React, { useEffect, useState } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import BlogBox from "../../../components/BlogBox";
import { blogsData } from "../../../constant/sampleData";

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedArticle(null);
      }
    };
    if (selectedArticle) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedArticle]);

  return (
    <section id="blog" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Writing
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Technical Notes &amp; Articles
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Practical notes on React architecture, modern JavaScript, REST APIs,
            and lessons learned shipping full-stack applications.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogsData.map((article) => (
            <BlogBox
              key={article.id}
              image={article.image}
              date={article.date}
              readTime={article.readTime}
              field={article.fields}
              title={article.title}
              description={article.description}
              onRead={() => setSelectedArticle(article)}
            />
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
              <span className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                {selectedArticle.fields}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <CloseRoundedIcon fontSize="small" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 flex items-center gap-3 text-xs font-medium text-slate-500">
                <span>{selectedArticle.date}</span>
                <span>·</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h3
                id="article-modal-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900"
              >
                {selectedArticle.title}
              </h3>

              <p className="mt-3 text-base font-medium leading-relaxed text-slate-700">
                {selectedArticle.description}
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-600">
                {selectedArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
