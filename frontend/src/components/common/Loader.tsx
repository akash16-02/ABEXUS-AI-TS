
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  Database,
  Network,
  ShieldCheck,
  Sparkles,
  Cpu,
  BarChart3,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* =========================================================
   ABEXUS AI — PREMIUM RESPONSIVE LOADER
   ========================================================= */

const stages = [
  "Initializing AI Engine",
  "Connecting Data Streams",
  "Ingesting Business Data",
  "Detecting Hidden Patterns",
  "Analyzing Trends",
  "Running AI Processing",
  "Generating Insights",
  "Preparing Analytics Dashboard",
];

const visualBarsA = [
  42, 68, 51, 78, 59, 86, 63, 92, 72, 84, 57, 76,
];

const visualBarsB = [
  32, 55, 44, 72, 49, 81, 61, 88, 53, 76, 67, 91,
];

const pipelineSteps = [
  "Data Sources",
  "Data Ingestion",
  "Data Processing",
  "Data Transformation",
];

const aiSteps = [
  "Pattern Detection",
  "Trend Analysis",
  "Model Processing",
  "Insight Generation",
];

/* =========================================================
   SMALL COMPONENTS
   ========================================================= */

function StatusDot({
  color = "cyan",
}: {
  color?: "cyan" | "purple" | "blue" | "green";
}) {
  const colorClasses = {
    cyan: "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,1)]",
    purple:
      "bg-purple-400 shadow-[0_0_14px_rgba(168,85,247,1)]",
    blue: "bg-blue-400 shadow-[0_0_14px_rgba(59,130,246,1)]",
    green:
      "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,1)]",
  };

  return (
    <span
      className={`h-2 w-2 rounded-full ${colorClasses[color]}`}
    />
  );
}

function PanelHeader({
  icon: Icon,
  title,
  subtitle,
  tone = "cyan",
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  tone?: "cyan" | "purple" | "blue";
}) {
  const iconStyles = {
    cyan: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    purple:
      "border-purple-400/20 bg-purple-400/10 text-purple-300",
    blue: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`
          flex h-9 w-9 items-center justify-center
          rounded-xl border ${iconStyles[tone]}
        `}
      >
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-[14px] text-slate-300">
          {title}
        </p>

        <p className="mt-0.5 truncate text-[9px] tracking-[0.13em] text-slate-600">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN
   ========================================================= */

export default function Loader() {
  const [stage, setStage] = useState(0);

  const reduceMotion = useReducedMotion();

  /* -------------------------------------------------------
     STAGE ROTATION
  ------------------------------------------------------- */

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setStage((current) => (current + 1) % stages.length);
    }, 900);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  /* -------------------------------------------------------
     PROGRESS
  ------------------------------------------------------- */

  const progress = useMemo(() => {
    return ((stage + 1) / stages.length) * 100;
  }, [stage]);

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        min-h-screen w-full
        overflow-hidden
        bg-[#01050d]
        text-white
      "
      style={{
        fontFamily: '"Times New Roman", Times, serif',
        fontSize: "14px",
      }}
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0 bg-[#01050d]" />

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[500px] w-[500px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-cyan-500/[0.045]
          blur-[120px]
          sm:h-[650px] sm:w-[650px]
          sm:blur-[130px]
        "
      />

      {/* CYAN LIGHT */}

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                opacity: [0.18, 0.3, 0.18],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -left-[35%] top-[8%]
          h-[360px] w-[360px]
          rounded-full
          bg-cyan-500/[0.08]
          blur-[110px]
          sm:-left-[12%]
          sm:h-[520px]
          sm:w-[520px]
          sm:blur-[150px]
        "
      />

      {/* PURPLE LIGHT */}

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1.05, 0.9, 1.05],
                opacity: [0.12, 0.22, 0.12],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-[35%] top-[12%]
          h-[380px] w-[380px]
          rounded-full
          bg-purple-600/[0.09]
          blur-[120px]
          sm:-right-[12%]
          sm:h-[540px]
          sm:w-[540px]
          sm:blur-[160px]
        "
      />

      {/* BLUE BOTTOM LIGHT */}

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: ["-50%", "-45%", "-50%"],
                opacity: [0.08, 0.15, 0.08],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          bottom-[-18%] left-1/2
          h-[380px] w-[520px]
          -translate-x-1/2
          rounded-full
          bg-blue-600/[0.08]
          blur-[120px]
          sm:h-[560px]
          sm:w-[760px]
          sm:blur-[170px]
        "
      />

      {/* GRID */}

      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.04]
          sm:opacity-[0.055]
          [background-image:linear-gradient(rgba(34,211,238,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.7)_1px,transparent_1px)]
          [background-size:36px_36px]
          sm:[background-size:52px_52px]
        "
      />

      {/* VIGNETTE */}

      <div
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(circle_at_center,transparent_18%,rgba(0,0,0,0.75)_100%)]
          sm:bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.7)_100%)]
        "
      />

      {/* SCAN LINES */}

      {!reduceMotion && (
        <>
          <motion.div
            animate={{
              y: ["-120%", "120%"],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              pointer-events-none absolute
              left-0 right-0 top-0
              h-[140px]
              bg-gradient-to-b
              from-transparent
              via-cyan-400/[0.06]
              to-transparent
              sm:h-[200px]
            "
          />

          <motion.div
            animate={{
              y: ["120%", "-120%"],
              opacity: [0, 0.25, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: 2,
            }}
            className="
              pointer-events-none absolute
              bottom-0 left-0 right-0
              h-[120px]
              bg-gradient-to-t
              from-transparent
              via-purple-400/[0.05]
              to-transparent
              sm:h-[180px]
            "
          />
        </>
      )}

      {/* =====================================================
          TOP BRAND
      ===================================================== */}

      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
          absolute
          left-1/2 top-4
          z-50
          -translate-x-1/2
          text-center
          sm:top-5
        "
      >
        <div className="flex items-center justify-center gap-2">
          <div
            className="
              flex h-6 w-6
              items-center justify-center
              rounded-lg
              border border-cyan-400/20
              bg-cyan-400/[0.06]
              sm:h-7 sm:w-7
            "
          >
            <Cpu
              size={12}
              className="text-cyan-300 sm:h-[14px] sm:w-[14px]"
            />
          </div>

          <h1
            className="
              text-[20px]
              font-bold
              tracking-[0.14em]
              text-white
              sm:text-[24px]
              sm:tracking-[0.17em]
              md:text-[28px]
            "
          >
            ABEXUS<span className="text-cyan-400">AI</span>
          </h1>
        </div>

        <p
          className="
            mt-1
            text-[7px]
            tracking-[0.18em]
            text-slate-600
            sm:text-[9px]
            sm:tracking-[0.23em]
            md:text-[10px]
          "
        >
          AI POWERED DATA ANALYTICS
        </p>
      </motion.div>

      {/* SECURITY */}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="
          absolute right-4 top-4
          z-50 hidden
          items-center gap-2
          rounded-full
          border border-emerald-400/10
          bg-white/[0.025]
          px-4 py-2
          backdrop-blur-xl
          xl:flex
        "
      >
        <ShieldCheck
          size={14}
          className="text-emerald-400"
        />

        <span className="text-[11px] text-slate-500">
          Secure AI Environment
        </span>

        <StatusDot color="green" />
      </motion.div>

      {/* =====================================================
          DESKTOP PANELS
          MOBILE-LA HIDE
      ===================================================== */}

      {/* ANALYTICS STREAM */}

      <motion.div
        initial={{ opacity: 0, x: -45, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9 }}
        className="
          absolute
          left-4 top-[14%]
          hidden
          w-[255px]
          sm:w-[300px]
          lg:block
          lg:left-[4%]
          lg:w-[335px]
          xl:left-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-cyan-400/[0.16]
            bg-[#06111f]/70
            p-5
            shadow-[0_25px_90px_rgba(0,0,0,0.45)]
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={Activity}
            title="Analytics Stream"
            subtitle="LIVE VISUAL PROCESSING"
          />

          <div
            className="
              mt-7 flex h-[145px]
              items-end gap-[6px]
              border-b border-cyan-400/[0.08]
              pb-1
            "
          >
            {visualBarsA.map((height, index) => (
              <motion.div
                key={index}
                animate={
                  reduceMotion
                    ? { height: `${height}%` }
                    : {
                        height: [
                          `${height}%`,
                          `${Math.max(18, height - 25)}%`,
                          `${Math.min(96, height + 9)}%`,
                          `${height}%`,
                        ],
                      }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: index * 0.08,
                  ease: "easeInOut",
                }}
                className="
                  min-w-0 flex-1
                  rounded-t-lg
                  bg-gradient-to-t
                  from-cyan-800
                  via-cyan-400
                  to-cyan-200
                  shadow-[0_0_15px_rgba(34,211,238,0.22)]
                "
              />
            ))}
          </div>

          <div
            className="
              mt-3 flex justify-between
              text-[8px] tracking-[0.12em]
              text-slate-700
            "
          >
            <span>DATA</span>
            <span>STREAM</span>
            <span>ANALYSIS</span>
            <span>AI</span>
          </div>
        </div>
      </motion.div>

      {/* AI PROCESSING */}

      <motion.div
        initial={{ opacity: 0, x: 45, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9 }}
        className="
          absolute
          right-4 top-[14%]
          hidden
          w-[255px]
          sm:w-[300px]
          lg:block
          lg:right-[4%]
          lg:w-[335px]
          xl:right-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-purple-400/[0.16]
            bg-[#071020]/70
            p-5
            shadow-[0_25px_90px_rgba(0,0,0,0.45)]
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={BrainCircuit}
            title="AI Processing"
            subtitle="CONTINUOUS COMPUTATION"
            tone="purple"
          />

          <div className="mt-5 flex justify-center">
            <div className="relative h-[155px] w-[155px]">
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: 360 }
                }
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute inset-0
                  rounded-full
                  border
                  border-purple-400/[0.08]
                  border-t-purple-400
                  border-r-blue-400
                "
              />

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: -360 }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute inset-[17px]
                  rounded-full
                  border
                  border-cyan-400/[0.08]
                  border-b-cyan-400
                  border-l-purple-400
                "
              />

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        scale: [1, 1.08, 1],
                        opacity: [0.25, 0.7, 0.25],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  absolute inset-[40px]
                  rounded-full
                  border border-cyan-300/20
                  bg-cyan-400/[0.03]
                "
              />

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        scale: [0.95, 1.05, 0.95],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  absolute left-1/2 top-1/2
                  flex h-[65px] w-[65px]
                  -translate-x-1/2 -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  border border-cyan-300/25
                  bg-[#03101c]
                "
              >
                <BrainCircuit
                  size={26}
                  className="text-cyan-200"
                />
              </motion.div>
            </div>
          </div>

          <div className="mt-2 text-center">
            <span className="text-[9px] tracking-[0.22em] text-purple-300">
              AI ENGINE ACTIVE
            </span>
          </div>
        </div>
      </motion.div>

      {/* DATA PIPELINE */}

      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="
          absolute
          left-[4%]
          top-1/2
          hidden
          w-[335px]
          -translate-y-1/2
          lg:block
          xl:left-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-blue-400/[0.16]
            bg-[#06101d]/70
            p-5
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={Network}
            title="Data Pipeline"
            subtitle="STREAM PROCESSING"
            tone="blue"
          />

          <div className="mt-7 space-y-5">
            {pipelineSteps.map((label, index) => (
              <div key={label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {label}
                  </span>

                  <span className="text-[9px] tracking-[0.08em] text-blue-400">
                    PROCESSING
                  </span>
                </div>

                <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    animate={
                      reduceMotion
                        ? { x: "0%" }
                        : { x: ["-110%", "170%"] }
                    }
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.23,
                    }}
                    className="
                      absolute inset-y-0
                      w-[58%]
                      rounded-full
                      bg-gradient-to-r
                      from-transparent
                      via-blue-400
                      to-cyan-300
                      shadow-[0_0_14px_rgba(59,130,246,0.7)]
                    "
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* AI INSIGHT ENGINE */}

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="
          absolute
          right-[4%]
          top-1/2
          hidden
          w-[335px]
          -translate-y-1/2
          lg:block
          xl:right-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-purple-400/[0.16]
            bg-[#071020]/70
            p-5
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={Sparkles}
            title="AI Insight Engine"
            subtitle="MODEL PROCESSING"
            tone="purple"
          />

          <div className="mt-7 space-y-5">
            {aiSteps.map((label, index) => (
              <div key={label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {label}
                  </span>

                  <span className="text-[9px] tracking-[0.08em] text-purple-400">
                    ACTIVE
                  </span>
                </div>

                <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    animate={
                      reduceMotion
                        ? { x: "0%" }
                        : { x: ["-110%", "170%"] }
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.2,
                    }}
                    className="
                      absolute inset-y-0
                      w-[62%]
                      rounded-full
                      bg-gradient-to-r
                      from-transparent
                      via-purple-500
                      to-cyan-300
                      shadow-[0_0_16px_rgba(168,85,247,0.65)]
                    "
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* TREND VISUALIZATION */}

      <motion.div
        initial={{ opacity: 0, x: -40, y: 25 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9 }}
        className="
          absolute
          bottom-[7%]
          left-4
          hidden
          w-[255px]
          sm:left-7
          sm:w-[300px]
          lg:block
          lg:left-[4%]
          lg:w-[335px]
          xl:left-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-cyan-400/[0.16]
            bg-[#06111f]/70
            p-5
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={BarChart3}
            title="Trend Visualization"
            subtitle="LIVE GRAPH ANIMATION"
          />

          <div className="relative mt-6 h-[120px] overflow-hidden">
            <svg
              viewBox="0 0 360 130"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient
                  id="cyanAreaPremium"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#22d3ee"
                    stopOpacity="0.28"
                  />

                  <stop
                    offset="100%"
                    stopColor="#22d3ee"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              <polygon
                points="
                  0,120
                  0,92
                  40,70
                  80,84
                  120,48
                  160,67
                  200,32
                  240,52
                  280,22
                  320,45
                  360,14
                  360,120
                "
                fill="url(#cyanAreaPremium)"
              />

              <motion.polyline
                points="
                  0,92
                  40,70
                  80,84
                  120,48
                  160,67
                  200,32
                  240,52
                  280,22
                  320,45
                  360,14
                "
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="700"
                animate={
                  reduceMotion
                    ? { strokeDashoffset: 0 }
                    : {
                        strokeDashoffset: [700, 0, -700],
                      }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.polyline
                points="
                  0,105
                  40,91
                  80,97
                  120,72
                  160,80
                  200,60
                  240,72
                  280,50
                  320,64
                  360,40
                "
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2"
                opacity="0.8"
                strokeDasharray="650"
                animate={
                  reduceMotion
                    ? { strokeDashoffset: 0 }
                    : {
                        strokeDashoffset: [650, 0, -650],
                      }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* DATA PROCESSING */}

      <motion.div
        initial={{ opacity: 0, x: 40, y: 25 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9 }}
        className="
          absolute
          bottom-[7%]
          right-4
          hidden
          w-[255px]
          sm:right-7
          sm:w-[300px]
          lg:block
          lg:right-[4%]
          lg:w-[335px]
          xl:right-[5%]
          xl:w-[370px]
        "
      >
        <div
          className="
            rounded-[26px]
            border border-blue-400/[0.16]
            bg-[#06101d]/70
            p-5
            backdrop-blur-2xl
          "
        >
          <PanelHeader
            icon={Database}
            title="Data Processing"
            subtitle="STREAM VISUALIZATION"
            tone="blue"
          />

          <div
            className="
              mt-6 flex h-[120px]
              items-end gap-[7px]
              border-b border-blue-400/[0.08]
              pb-1
            "
          >
            {visualBarsB.map((height, index) => (
              <motion.div
                key={index}
                animate={
                  reduceMotion
                    ? { height: `${height}%` }
                    : {
                        height: [
                          `${height}%`,
                          `${Math.max(15, height - 24)}%`,
                          `${Math.min(97, height + 11)}%`,
                          `${height}%`,
                        ],
                      }
                }
                transition={{
                  duration: 2.3,
                  repeat: Infinity,
                  delay: index * 0.08,
                  ease: "easeInOut",
                }}
                className="
                  flex-1
                  rounded-t-md
                  bg-gradient-to-t
                  from-blue-800
                  via-blue-500
                  to-cyan-300
                  shadow-[0_0_13px_rgba(59,130,246,0.24)]
                "
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* =====================================================
          MOBILE MINI ANALYTICS
          Only visible below lg
      ===================================================== */}

      <div
        className="
          absolute
          left-1/2
          top-[17%]
          z-20
          w-[calc(100%-32px)]
          max-w-[360px]
          -translate-x-1/2
          lg:hidden
        "
      >
        <div
          className="
            rounded-2xl
            border border-cyan-400/[0.13]
            bg-[#06111f]/60
            px-4 py-3
            backdrop-blur-xl
          "
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity
                size={15}
                className="text-cyan-300"
              />

              <span className="text-[11px] text-slate-400">
                LIVE AI ANALYTICS
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <StatusDot color="cyan" />

              <span className="text-[8px] tracking-[0.12em] text-cyan-400">
                ACTIVE
              </span>
            </div>
          </div>

          <div
            className="
              mt-3 flex h-[38px]
              items-end gap-[3px]
            "
          >
            {visualBarsA.map((height, index) => (
              <motion.div
                key={index}
                animate={
                  reduceMotion
                    ? { height: `${height}%` }
                    : {
                        height: [
                          `${height}%`,
                          `${Math.max(20, height - 20)}%`,
                          `${height}%`,
                        ],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.06,
                }}
                className="
                  flex-1
                  rounded-t-sm
                  bg-gradient-to-t
                  from-cyan-700
                  to-cyan-300
                "
              />
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================
          CENTRAL AI CORE
      ===================================================== */}

      <div
        className="
          absolute
          left-1/2
          top-[48%]
          z-30
          flex
          -translate-x-1/2
          -translate-y-1/2
          flex-col
          items-center
          sm:top-1/2
        "
      >
        {/* AURA */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: [0.9, 1.12, 0.9],
                  opacity: [0.12, 0.28, 0.12],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            h-[190px] w-[190px]
            rounded-full
            bg-cyan-400/[0.06]
            blur-[55px]
            sm:h-[330px]
            sm:w-[330px]
            sm:blur-[70px]
            md:h-[400px]
            md:w-[400px]
          "
        />

        {/* OUTER RING */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { rotate: 360 }
          }
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            h-[180px] w-[180px]
            rounded-full
            border border-cyan-400/[0.09]
            border-t-cyan-300
            border-r-blue-400/70
            shadow-[0_0_35px_rgba(34,211,238,0.08)]
            sm:h-[300px]
            sm:w-[300px]
            md:h-[350px]
            md:w-[350px]
            lg:h-[390px]
            lg:w-[390px]
          "
        >
          <span
            className="
              absolute
              left-1/2
              top-[-3px]
              h-2
              w-2
              -translate-x-1/2
              rounded-full
              bg-cyan-300
              shadow-[0_0_20px_rgba(34,211,238,1)]
            "
          />
        </motion.div>

        {/* PURPLE RING */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { rotate: -360 }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            h-[155px] w-[155px]
            rounded-full
            border border-purple-400/[0.08]
            border-b-purple-400
            border-l-cyan-400/60
            sm:h-[255px]
            sm:w-[255px]
            md:h-[295px]
            md:w-[295px]
            lg:h-[325px]
            lg:w-[325px]
          "
        >
          <span
            className="
              absolute
              bottom-[-3px]
              left-1/2
              h-2
              w-2
              -translate-x-1/2
              rounded-full
              bg-purple-400
              shadow-[0_0_18px_rgba(168,85,247,1)]
            "
          />
        </motion.div>

        {/* BLUE PULSE */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.2, 0.65, 0.2],
                }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
          className="
            absolute
            h-[130px] w-[130px]
            rounded-full
            border border-blue-400/25
            shadow-[0_0_50px_rgba(59,130,246,0.1)]
            sm:h-[215px]
            sm:w-[215px]
            md:h-[245px]
            md:w-[245px]
          "
        />

        {/* CORE */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: [1, 1.045, 1],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            relative
            flex
            h-[92px] w-[92px]
            items-center justify-center
            rounded-full
            border border-cyan-300/30
            bg-[#020d18]
            shadow-[0_0_75px_rgba(34,211,238,0.28)]
            sm:h-[135px]
            sm:w-[135px]
            md:h-[155px]
            md:w-[155px]
          "
        >
          <div
            className="
              absolute inset-3
              rounded-full
              border border-cyan-400/[0.10]
              sm:inset-4
            "
          />

          <div
            className="
              absolute inset-6
              rounded-full
              border border-purple-400/[0.10]
              sm:inset-8
            "
          />

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : {
                    scale: [0.55, 1, 0.55],
                    opacity: [0.25, 1, 0.25],
                  }
            }
            transition={{
              duration: 1.6,
              repeat: Infinity,
            }}
            className="
              absolute
              h-7 w-7
              rounded-full
              bg-cyan-300
              shadow-[0_0_45px_rgba(34,211,238,1)]
              sm:h-11
              sm:w-11
            "
          />

          <BrainCircuit
            size={27}
            className="
              relative z-10
              text-cyan-100/90
              sm:h-10
              sm:w-10
            "
          />
        </motion.div>

        {/* PARTICLES */}

        {!reduceMotion &&
          Array.from({ length: 28 }).map((_, index) => {
            const angle =
              (index / 28) * Math.PI * 2;

            const radius =
              95 + (index % 4) * 16;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <motion.span
                key={index}
                initial={{
                  x,
                  y,
                  opacity: 0,
                  scale: 0.2,
                }}
                animate={{
                  x: 0,
                  y: 0,
                  opacity: [0, 1, 0],
                  scale: [0.2, 1, 0.1],
                }}
                transition={{
                  duration: 2.3,
                  repeat: Infinity,
                  delay: index * 0.09,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-cyan-300
                  shadow-[0_0_12px_rgba(34,211,238,1)]
                "
              />
            );
          })}

        {/* =====================================================
            CENTRAL BRAND
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            mt-[145px]
            text-center
            sm:mt-[225px]
            md:mt-[255px]
            lg:mt-[285px]
          "
        >
          <h2
            className="
              text-[20px]
              font-bold
              tracking-[0.13em]
              text-white
              sm:text-[28px]
              sm:tracking-[0.16em]
              md:text-[31px]
            "
          >
            ABEXUS<span className="text-cyan-400">AI</span>
          </h2>

          <div
            className="
              mx-auto mt-1
              h-px w-20
              bg-gradient-to-r
              from-transparent
              via-cyan-400
              to-transparent
              sm:mt-2
              sm:w-28
            "
          />

          <p
            className="
              mt-1
              text-[7px]
              tracking-[0.16em]
              text-slate-600
              sm:mt-2
              sm:text-[10px]
              sm:tracking-[0.2em]
            "
          >
            INTELLIGENT DATA ANALYTICS
          </p>
        </motion.div>

        {/* =====================================================
            STATUS
        ===================================================== */}

        <div
          className="
            mt-4
            flex
            items-center
            gap-1.5
            sm:mt-5
            sm:gap-2
          "
        >
          <motion.span
            animate={
              reduceMotion
                ? undefined
                : {
                    scale: [0.7, 1.15, 0.7],
                    opacity: [0.3, 1, 0.3],
                  }
            }
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="
              h-1.5 w-1.5
              rounded-full
              bg-cyan-400
              shadow-[0_0_15px_rgba(34,211,238,1)]
              sm:h-2
              sm:w-2
            "
          />

          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="
              min-w-[160px]
              text-center
              text-[9px]
              text-slate-400
              sm:min-w-[190px]
              sm:text-[13px]
            "
          >
            {stages[stage]}
          </motion.p>

          <div className="flex gap-1">
            {[0, 1, 2].map((item) => (
              <motion.span
                key={item}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: [0.2, 1, 0.2],
                      }
                }
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: item * 0.2,
                }}
                className="
                  h-1 w-1
                  rounded-full
                  bg-cyan-400
                "
              />
            ))}
          </div>
        </div>

        {/* =====================================================
            PROGRESS
        ===================================================== */}

        <div
          className="
            mt-3
            w-[190px]
            sm:mt-4
            sm:w-[270px]
          "
        >
          <div
            className="
              mb-1
              flex
              items-center
              justify-between
              text-[7px]
              tracking-[0.1em]
              text-slate-700
              sm:mb-1.5
              sm:text-[8px]
              sm:tracking-[0.12em]
            "
          >
            <span>PROCESSING STATUS</span>

            <span>
              {Math.round(progress)}%
            </span>
          </div>

          <div
            className="
              h-1
              overflow-hidden
              rounded-full
              bg-white/[0.06]
            "
          >
            <motion.div
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-500
                via-cyan-300
                to-purple-400
                shadow-[0_0_14px_rgba(34,211,238,0.7)]
              "
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          </div>
        </div>
      </div>

      {/* =====================================================
          MOBILE BOTTOM STATUS
      ===================================================== */}

      <div
        className="
          absolute
          bottom-5
          left-1/2
          z-40
          flex
          -translate-x-1/2
          items-center
          gap-2
          whitespace-nowrap
          rounded-full
          border border-cyan-400/[0.10]
          bg-white/[0.02]
          px-4 py-2
          backdrop-blur-xl
          lg:hidden
        "
      >
        <StatusDot color="green" />

        <span
          className="
            text-[8px]
            tracking-[0.12em]
            text-slate-600
          "
        >
          SECURE AI ENVIRONMENT
        </span>

        <span className="text-[8px] text-cyan-500">
          •
        </span>

        <span
          className="
            text-[8px]
            tracking-[0.1em]
            text-cyan-500
          "
        >
          ONLINE
        </span>
      </div>
    </div>
  );
}

