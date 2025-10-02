import type React from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "default";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  variant = "default",
  type,
  className,
  children,
  onClick,
}: ButtonProps) {
  const variantStyle = {
    default: "text-white hover:cursor-pointer",
    primary:
      "bg-[#643B9A] text-white px-5 rounded-lg py-2 hover:cursor-pointer",
    secondary: "border px-5 rounded-lg py-2 text-white hover:cursor-pointer",
  };

  return (
    <button
      type={type}
      className={`${variantStyle[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
