import { forwardRef } from 'react';
import { clsx } from 'clsx';

export interface DatePickerProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  label?: string;
  error?: string;
  className?: string;
  inputClassName?: string;
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ label, error, className, inputClassName, id, ...props }, ref) => {
    const inputId = id ?? `date-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={clsx('w-full', className)}>
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type="date"
          className={clsx(
            'w-full h-10 rounded-lg border bg-white px-3 text-sm text-gray-900',
            'focus:outline-none focus:ring-2 focus:ring-[#1E63D6]/30 focus:border-[#1E63D6]',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50',
            'transition-colors duration-150',
            error ? 'border-red-400' : 'border-gray-300 hover:border-gray-400',
            inputClassName
          )}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';
