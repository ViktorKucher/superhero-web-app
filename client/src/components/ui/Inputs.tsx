import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const baseStyles = "w-full px-4 py-2 rounded-xl border transition-all outline-none focus:ring-2 focus:ring-blue-500";
const errorStyles = "border-red-500 bg-red-50";
const normalStyles = "border-gray-200 focus:border-blue-500";

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = "", type, ...props }, ref) => {
      const fileStyles = type === "file" 
        ? "file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        : "";
  
      return (
        <div className="w-full space-y-1">
          {label && <label className="font-medium text-gray-700 ml-1">{label}</label>}
          <input
            ref={ref}
            type={type}
            className={`${baseStyles} ${error ? errorStyles : normalStyles} ${fileStyles} ${className}`}
            {...props}
          />
          {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
        </div>
      );
    }
  );

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full space-y-1">
        {label && <label className="font-medium text-gray-700 ml-1">{label}</label>}
        <textarea
          ref={ref}
          className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
      </div>
    );
  }
);