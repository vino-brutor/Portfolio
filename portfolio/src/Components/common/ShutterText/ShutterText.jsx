import { motion as Motion, useReducedMotion } from "framer-motion";

import styles from "./ShutterText.module.css";

function ShutterText({ text, isVisible, variant = "default", className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  const showSlices = isVisible && !shouldReduceMotion;
  const characters = text.split("");

  const rootClassName = `${styles.root} ${styles[variant]} ${className}`.trim();

  return (
    <span className={rootClassName} aria-label={text}>
      <span className={styles.line} aria-hidden="true">
        {characters.map((character, index) => (
          <span className={styles.character} key={`${character}-${index}`}>
            <Motion.span
              className={styles.mainCharacter}
              initial={false}
              animate={
                isVisible || shouldReduceMotion
                  ? { opacity: 1, filter: "blur(0px)" }
                  : { opacity: 0, filter: "blur(10px)" }
              }
              transition={
                showSlices
                  ? { delay: index * 0.04 + 0.3, duration: 0.8 }
                  : { duration: 0 }
              }
            >
              {character === " " ? "\u00A0" : character}
            </Motion.span>

            {showSlices && (
              <span className={styles.sliceMask} aria-hidden="true">
                <Motion.span
                  className={`${styles.slice} ${styles.topSlice}`}
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "100%", opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.04,
                    ease: "easeInOut",
                  }}
                >
                  {character === " " ? "\u00A0" : character}
                </Motion.span>

                <Motion.span
                  className={`${styles.slice} ${styles.middleSlice}`}
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: "-100%", opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.04 + 0.1,
                    ease: "easeInOut",
                  }}
                >
                  {character === " " ? "\u00A0" : character}
                </Motion.span>

                <Motion.span
                  className={`${styles.slice} ${styles.bottomSlice}`}
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "100%", opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.04 + 0.2,
                    ease: "easeInOut",
                  }}
                >
                  {character === " " ? "\u00A0" : character}
                </Motion.span>
              </span>
            )}
          </span>
        ))}
      </span>
    </span>
  );
}

export default ShutterText;
