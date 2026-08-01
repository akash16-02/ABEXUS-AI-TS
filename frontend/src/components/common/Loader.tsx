import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]">
      <div className="flex flex-col items-center">

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "linear",
          }}
          className="h-20 w-20 rounded-full border-4 border-cyan-500 border-t-transparent"
        />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="mt-8 text-3xl font-bold text-white"
        >
          ABEXUS
          <span className="text-cyan-400"> AI</span>
        </motion.h1>

      </div>
    </div>
  );
}