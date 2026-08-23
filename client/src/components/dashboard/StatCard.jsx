import { motion } from "motion/react";

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 backdrop-blur-xl transition duration-300 hover:border-white/[0.14] hover:bg-white/[0.05]"
    >

      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-600/10 blur-3xl transition group-hover:bg-cyan-500/10" />

      <div className="relative">

        <div className="mb-6 flex items-start justify-between">

          <div className="rounded-xl bg-white/[0.05] p-3 text-violet-300">
            <Icon size={19} />
          </div>

          <span className="text-xs text-emerald-400">
            {change}
          </span>

        </div>

        <p className="text-sm text-slate-500">
          {title}
        </p>

        <p className="mt-1 text-3xl font-semibold tracking-tight">
          {value}
        </p>

      </div>

    </motion.div>
  );
};

export default StatCard;