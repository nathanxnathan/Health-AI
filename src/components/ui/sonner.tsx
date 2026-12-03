'use client';

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:!bg-white group-[.toaster]:text-foreground group-[.toaster]:!border-0 group-[.toaster]:!border-none group-[.toaster]:!outline-none group-[.toaster]:!ring-0 group-[.toaster]:!shadow-xl group-[.toaster]:rounded-2xl group-[.toaster]:px-6 group-[.toaster]:py-4',
          title: 'group-[.toast]:!text-primary group-[.toast]:font-semibold',
          description: 'group-[.toast]:text-muted-foreground group-[.toast]:font-light',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
      style={
        {
          '--normal-bg': 'white',
          '--normal-border': 'transparent',
          '--border-radius': '1rem',
          '--toast-border-width': '0px',
          '--border-width': '0px',
          '--toast-close-button-start': '0',
          '--toast-close-button-end': 'auto',
        } as React.CSSProperties
      }
      icons={{
        success: <CircleCheckIcon className="size-4 text-primary" />,
        info: <InfoIcon className="size-4 text-primary" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      {...props}
    />
  );
};

export { Toaster };
