"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const Photo = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full h-full relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 2, duration: 0.4, ease: "easeIn" },
        }}
      >
        {/* image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 2.4, duration: 0.4, ease: "easeInOut" },
          }}
          className="relative w-[300px] max-w-full xl:w-[500px] p-3"
        >
          <Image
            src="/assets/photo.png"
            priority
            quality={100}
            width={768}
            height={972}
            sizes="(min-width: 1200px) 500px, 300px"
            alt="Jean-Luc Luzemba"
            className="w-full h-auto"
          />
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.rect
              x="2"
              y="2"
              width="calc(100% - 4px)"
              height="calc(100% - 4px)"
              rx="28"
              fill="none"
              stroke="#00ff99"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ strokeDasharray: "24 10 0 0" }}
              animate={
                reduceMotion
                  ? { strokeDasharray: "24 10 0 0" }
                  : {
                      strokeDasharray: [
                        "15 120 25 25",
                        "16 25 92 72",
                        "4 250 22 22",
                      ],
                      strokeDashoffset: [0, -250],
                    }
              }
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Photo;
