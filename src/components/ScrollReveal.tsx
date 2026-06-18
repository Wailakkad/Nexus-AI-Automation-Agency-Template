import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'fade' | 'zoom-in' | 'zoom-out' | 'flip' | 'rotate-in';
  duration?: number;
  delay?: number;
  distance?: number;
  once?: boolean;
  className?: string;
  threshold?: number;
  useSpring?: boolean;
  key?: string | number;
}

export default function ScrollReveal({
  children,
  variant = 'fade-up',
  duration = 0.8,
  delay = 0,
  distance = 30,
  once = false,
  className = '',
  threshold = 0.1,
  useSpring = false,
}: ScrollRevealProps) {
  const transition = useSpring
    ? {
        type: 'spring' as const,
        stiffness: 120,
        damping: 20,
        delay,
      }
    : {
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      };

  const getVariants = () => {
    const hidden = { opacity: 0 };
    const visible = {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      transition,
    };

    switch (variant) {
      case 'fade-up':
        return { hidden: { ...hidden, y: distance }, visible };
      case 'fade-down':
        return { hidden: { ...hidden, y: -distance }, visible };
      case 'fade-left':
        return { hidden: { ...hidden, x: distance }, visible };
      case 'fade-right':
        return { hidden: { ...hidden, x: -distance }, visible };
      case 'scale':
        return { hidden: { ...hidden, scale: 0.94 }, visible };
      case 'zoom-in':
        return { hidden: { ...hidden, scale: 0.8 }, visible: { ...visible, scale: 1 } };
      case 'zoom-out':
        return { hidden: { ...hidden, scale: 1.15 }, visible: { ...visible, scale: 1 } };
      case 'flip':
        return { hidden: { ...hidden, rotateX: 75, y: 20 }, visible: { ...visible, rotateX: 0, y: 0 } };
      case 'rotate-in':
        return { hidden: { ...hidden, rotate: -12, scale: 0.9 }, visible: { ...visible, rotate: 0, scale: 1 } };
      case 'fade':
      default:
        return { hidden, visible };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  delayChildren?: number;
  staggerChildren?: number;
  once?: boolean;
  className?: string;
  threshold?: number;
}

export function StaggerContainer({
  children,
  delayChildren = 0,
  staggerChildren = 0.15,
  once = false,
  className = '',
  threshold = 0.05,
}: StaggerContainerProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren,
        staggerChildren,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
