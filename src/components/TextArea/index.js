import React from "react";

const TextArea = ({
  name,
  id,
  value,
  placeholder,
  rows = 4,
  className = "",
  onChange,
  required = false,
  ...rest
}) => {
  return (
    <textarea
      name={name}
      id={id || name}
      value={value}
      rows={rows}
      placeholder={placeholder}
      required={required}
      onChange={onChange}
      className={`w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/15 resize-y ${className}`}
      {...rest}
    />
  );
};

export default TextArea;
