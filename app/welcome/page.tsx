"use client";
import {
  useAnimate,
  motion,
  stagger,
  AnimatePresence,
  useMotionValue,
} from "motion/react";
import { useEffect, useState } from "react";
export default function WelcomePage() {
  const [scope, animate] = useAnimate();
  const [hover, setHover] = useState(false);
  const colorValue = useMotionValue(0);
  const bgColors = ["#80ed99", "#9d4edd", "#f26a8d"];
  useEffect(() => {
    animateHeading();
  }, []);

  const hoverTextHandler = (value: boolean) => {
    const random = Math.floor(Math.random() * bgColors.length);
    colorValue.set(random);
    setHover(value);
  };

  const animateHeading = () => {
    animate(
      "span",
      {
        opacity: 1,
        filter: "blur(0)",
        y: 1,
      },
      { duration: 0.5, ease: "easeInOut", delay: stagger(0.02) }
    );
  };
  const welcomeText = "Welcome";
  return (
    <AnimatePresence>
      <motion.main
        initial={{ backgroundColor: "#ffffff" }}
        animate={{
          backgroundColor: hover ? bgColors[colorValue.get()] : "#ffffff",
        }}
        transition={{ duration: 0.8, ease: "backInOut" }}
        exit={{ backgroundColor: "#ffffff" }}
        className="relative min-h-screen flex items-center justify-center bg-white"
      >
        <div ref={scope}>
          <motion.h1
            initial={{ color: "#1d293d" }}
            animate={{
              color: hover ? "#ffffff" : "#1d293d",
            }}
            transition={{ duration: 1, ease: "backInOut" }}
            exit={{ color: "#1d293d" }}
            onHoverStart={() => hoverTextHandler(true)}
            onHoverEnd={() => hoverTextHandler(false)}
            className="heading text-3xl sm:text-9xl font-extrabold font-open hover:cursor-default"
          >
            {welcomeText.split("").map((char, idx) => (
              <motion.span
                style={{ opacity: 0, filter: "blur(10px)", y: 0 }}
                key={idx}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>
      </motion.main>
    </AnimatePresence>
  );
}
