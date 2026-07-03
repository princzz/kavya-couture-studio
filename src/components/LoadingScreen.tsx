import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import kavyaLogo from "@/assets/kavya-logo.png";
import { CONTACT } from "@/lib/site-data";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  // 0: english in, 1: kannada in, 2: morph + logo, 3: done
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1400),
      setTimeout(() => setStep(2), 2600),
      setTimeout(() => onDone(), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      initial={{ background: "#FFF7D6" }}
      animate={{
        background:
          step >= 2
            ? "linear-gradient(135deg, #7A4B2A 0%, #4E2E1E 100%)"
            : "#FFF7D6",
      }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      exit={{ opacity: 0 }}
    >
      <div className="relative flex flex-col items-center px-6 text-center">
        <motion.img
          src={logoMark}
          alt="Kavya Dresses logo"
          width={512}
          height={512}
          className="mb-6 h-28 w-28 object-contain sm:h-36 sm:w-36"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{
            opacity: 1,
            scale: step >= 2 ? 1.08 : 1,
            filter: step >= 2 ? "brightness(1.35) saturate(1.1)" : "none",
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />

        <div className="relative h-16 w-[300px] sm:w-[420px]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.h1
                key="en"
                className="absolute inset-0 flex items-center justify-center font-display text-4xl font-bold tracking-wide text-[#4E2E1E] sm:text-5xl"
                initial={{ x: 120, opacity: 0, clipPath: "inset(0 0 0 100%)" }}
                animate={{ x: 0, opacity: 1, clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                Kavya Dresses
              </motion.h1>
            )}
            {step >= 1 && (
              <motion.h1
                key="kn"
                className="kn absolute inset-0 flex items-center justify-center text-4xl font-bold tracking-wide sm:text-5xl"
                initial={{ x: -120, opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                animate={{
                  x: 0,
                  opacity: 1,
                  clipPath: "inset(0 0% 0 0)",
                  color: step >= 2 ? "#F2D98C" : "#7A4B2A",
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {CONTACT.nameKn}
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          className="mt-4 h-[2px] w-40 origin-left rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #C89B35, transparent)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <motion.p
          className="mt-3 text-xs uppercase tracking-[0.35em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 2 ? 0.85 : 0.55, color: step >= 2 ? "#F2D98C" : "#7A4B2A" }}
          transition={{ duration: 0.6 }}
        >
          Premium Ladies Tailoring
        </motion.p>
      </div>
    </motion.div>
  );
}
