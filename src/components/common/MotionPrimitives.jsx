import { motion } from "motion/react";
import { EASE_OUT_CORPORATE, VIEWPORT_CONFIG } from "./motionConfig";

const MOTION_TAGS = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  nav: motion.nav,
  ul: motion.ul,
  li: motion.li,
  a: motion.a,
};

const getHiddenState = (variant, distance) => {
  switch (variant) {
    case "fade-down":
      return { opacity: 0, y: -distance };
    case "fade-in":
      return { opacity: 0 };
    case "slide-left":
      return { opacity: 0, x: distance };
    case "slide-right":
      return { opacity: 0, x: -distance };
    case "scale":
      return { opacity: 0, scale: 0.96 };
    case "fade-up":
    default:
      return { opacity: 0, y: distance };
  }
};

const getVisibleState = (variant) => {
  switch (variant) {
    case "fade-down":
    case "fade-up":
      return { opacity: 1, y: 0 };
    case "fade-in":
      return { opacity: 1 };
    case "slide-left":
    case "slide-right":
      return { opacity: 1, x: 0 };
    case "scale":
      return { opacity: 1, scale: 1 };
    default:
      return { opacity: 1, y: 0 };
  }
};

export const Reveal = ({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 1.05,
  distance = 20,
  className = "",
  as = "div",
  viewport = VIEWPORT_CONFIG,
  immediate = false,
  style,
  ...rest
}) => {
  const MotionTag = MOTION_TAGS[as] || motion.div;
  const hidden = getHiddenState(variant, distance);
  const visible = getVisibleState(variant);
  const transition = {
    duration,
    delay,
    ease: EASE_OUT_CORPORATE,
  };

  if (immediate) {
    return (
      <MotionTag
        initial={hidden}
        animate={visible}
        transition={transition}
        className={className}
        style={style}
        {...rest}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={hidden}
      whileInView={visible}
      viewport={viewport}
      transition={transition}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export const StaggerContainer = ({
  children,
  stagger = 0.16,
  delayChildren = 0.08,
  className = "",
  as = "div",
  viewport = VIEWPORT_CONFIG,
  immediate = false,
  style,
  ...rest
}) => {
  const MotionTag = MOTION_TAGS[as] || motion.div;
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <MotionTag
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
        style={style}
        {...rest}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export const StaggerItem = ({
  children,
  variant = "fade-up",
  duration = 1.0,
  distance = 18,
  className = "",
  as = "div",
  style,
  ...rest
}) => {
  const MotionTag = MOTION_TAGS[as] || motion.div;
  const variants = {
    hidden: getHiddenState(variant, distance),
    visible: {
      ...getVisibleState(variant),
      transition: {
        duration,
        ease: EASE_OUT_CORPORATE,
      },
    },
  };

  return (
    <MotionTag
      variants={variants}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};
