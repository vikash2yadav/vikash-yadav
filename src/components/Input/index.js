import React from "react";

const Input = ({
  type = "text",
  name,
  id,
  value,
  placeholder,
  className = "",
  onChange,
  required = false,
  ...rest
}) => {
  return (
    <input
      type={type}
      id={id || name}
      name={name}
      value={value}
      placeholder={placeholder}
      required={required}
      onChange={onChange}
      className={`w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/15 ${className}`}
      {...rest}
    />
  );
};

export default Input;
