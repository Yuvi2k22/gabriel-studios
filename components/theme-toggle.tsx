'use client';

import { MoonIcon, SunIcon } from 'lucide-react';

import { cn } from '../lib/utils';
import { Button, type ButtonProps } from './button';

export type ThemeToggleProps = Omit<
  ButtonProps,
  'variant' | 'size' | 'onClick'
>;

export function ThemeToggle({
  className,
  ...props
}: ThemeToggleProps): React.JSX.Element {
  return (
    <Button
      variant="outline"
      size="icon"
      className={cn('bg-background', className)}
      {...props}
    >
      <SunIcon
        className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
        aria-hidden="true"
      />
      <MoonIcon
        className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
        aria-hidden="true"
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
