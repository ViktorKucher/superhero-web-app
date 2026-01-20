import React from "react";

type ButtonVariant = "primary" | "danger" | "success" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  success: "bg-green-600 text-white hover:bg-green-700",
  danger: "bg-red-600 text-white hover:bg-red-700",
  outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
  ghost: "text-blue-600 hover:underline hover:bg-blue-50",
};

export const Button = ({ 
  variant = "primary", 
  children, 
  className = "", 
  disabled,
  ...props 
}: ButtonProps) => {
  const baseStyles = "px-4 py-2 rounded-xl transition font-medium text-sm flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed";
  const variantStyle = variantStyles[variant];

  return (
    <button 
      className={`${baseStyles} ${variantStyle} ${className}`} 
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};