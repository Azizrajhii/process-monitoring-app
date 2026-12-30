import * as React from 'react';
import Box, { BoxProps } from '@mui/material/Box';

type RevealProps = BoxProps & {
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'zoom';
};

export function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const ref = React.useRef<T | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node || inView) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px', ...options },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, options]);

  return { ref, inView };
}

export default function Reveal({ delay = 0, variant = 'up', className, style, ...props }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Box
      ref={ref}
      data-variant={variant}
      className={['pm-reveal', inView ? 'pm-visible' : '', className].filter(Boolean).join(' ')}
      style={{ ...style, ['--pm-delay' as string]: `${delay}ms` }}
      {...props}
    />
  );
}
