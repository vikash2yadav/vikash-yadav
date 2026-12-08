import React from "react";

const Button = ({
  name,
  className = "",
  type = "button",
  style,
  onClick,
  label,
  disabled = false,
  children,
}) => {
  return (
    <button
      name={name}
      type={type}
      style={style}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {label || children}
    </button>
  );
};

export default Button;
