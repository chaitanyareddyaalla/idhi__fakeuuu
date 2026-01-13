'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full px-4 py-2 text-base border border-gray-300 rounded-lg',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
      'placeholder:text-gray-400',
      'transition-all duration-200',
      className
    )}
    {...props}
  />
));

Input.displayName = 'Input';

export { Input };
