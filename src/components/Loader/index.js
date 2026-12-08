import React from "react";

const Loader = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 animate-bounce rounded-full bg-rose-600 [animation-delay:-0.3s]" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-rose-600 [animation-delay:-0.15s]" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-rose-600" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
        Loading Portfolio
      </p>
    </div>
  );
};

export default Loader;
