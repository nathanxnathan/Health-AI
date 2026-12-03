'use client';

import { useInView, UseInViewOptions } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import React from 'react';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  viewport?: UseInViewOptions;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.5,
  viewport = { once: true, margin: '-50px' },
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewport);

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all ease-out',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        className,
      )}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration * 1000}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function FadeInStagger({
  children,
  className,
  delay = 0,
  staggerDelay = 100,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}) {
  return (
    <div className={className}>
      {React.Children.map(children, (child, i) => {
        if (React.isValidElement(child)) {
          return <FadeIn delay={delay + i * staggerDelay}>{child}</FadeIn>;
        }
        return child;
      })}
    </div>
  );
}
