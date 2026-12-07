import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-text-secondary dark:text-gray-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full bg-[#172235] border border-border-color dark:border-gray-700 rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-transparent transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 ${
            error ? 'border-red-500 focus:ring-red-500' : ''
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
