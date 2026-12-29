import { motion, useReducedMotion, type Variants } from 'motion/react';

type TextAnimateVariant = 'blurIn' | 'fadeIn' | 'slideUp';

interface TextAnimateProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  variant?: TextAnimateVariant;
  by?: 'text' | 'word';
  once?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const ITEM_VARIANTS: Record<TextAnimateVariant, Variants> = {
  blurIn: {
    hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 },
  },
};

const CONTAINER_VARIANTS: Variants = {
  hidden: {},
  show: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

export function TextAnimate({
  text,
  className,
  delay = 0,
  duration = 0.62,
  stagger = 0.055,
  variant = 'blurIn',
  by = 'word',
  once = true,
}: TextAnimateProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  const viewport = { once, margin: '0px 0px -12% 0px' } as const;

  if (by === 'text') {
    return (
      <motion.span
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={ITEM_VARIANTS[variant]}
        transition={{ duration, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    );
  }

  const words = text.split(' ');

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={CONTAINER_VARIANTS}
      custom={{ delay, stagger }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="text-animate-word"
          variants={ITEM_VARIANTS[variant]}
          transition={{ duration, ease: EASE }}
        >
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
}
