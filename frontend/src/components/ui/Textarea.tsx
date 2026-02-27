import { forwardRef } from 'react';
import { clsx } from 'clsx';

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  label?: string;
  error?: string;
  helperText?: string;
  maxLength?: number;
  showCount?: boolean;
  className?: string;
  textareaClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, maxLength, showCount, className, textareaClassName, id, value, ...props }, ref) => {
    const textareaId = id ?? `textarea-${Math.random().toString(36).slice(2, 9)}`;
    const charCount = typeof value === 'string' ? value.length : 0;

    return (
      <div className={clsx('w-full', className)}>
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-gray-700 mb-1.5">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          maxLength={maxLength}
          className={clsx(
            'w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-900 resize-y min-h-[100px]',
            'placeholder:text-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-[#1E63D6]/30 focus:border-[#1E63D6]',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50',
            'transition-colors duration-150',
            error ? 'border-red-400' : 'border-gray-300 hover:border-gray-400',
            textareaClassName
          )}
          aria-invalid={!!error}
          {...props}
        />
        <div className="flex justify-between mt-1">
          {error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : helperText ? (
            <p className="text-sm text-gray-500">{helperText}</p>
          ) : (
            <span />
          )}
          {showCount && maxLength && (
            <span className={clsx('text-xs', charCount >= maxLength ? 'text-red-600' : 'text-gray-400')}>
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
