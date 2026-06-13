'use client';

import { motion } from 'framer-motion';
import { Course } from '@/types';
import { DynamicIcon } from './icons';

// Fine-tuned natural spring physics for crisp user feedback
const cardSpring = { type: 'spring', stiffness: 260, damping: 20 };

export default function BentoGrid({ courses }: { courses: Course[] }) {
  
  // Stagger arrangement sequence for incoming layout cards
  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.02 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: cardSpring }
  };

  return (
    <motion.div 
      variants={gridVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 auto-rows-[220px]"
    >
      {/* Hero Card: Spans 2 blocks wide on large setups */}
      <motion.section
        variants={itemVariants}
        className="lg:col-span-2 row-span-1 rounded-3xl bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-between relative overflow-hidden"
      >
        <div className="z-10">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100">
            Welcome back, Pilot
          </h1>
          <p className="text-zinc-400 text-sm mt-1.5 font-normal">
            Your tracking systems are synced up and ready.
          </p>
        </div>
        <div className="z-10 flex items-center gap-2 text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full w-fit">
          <span>⚡ 14 Day Streak Active</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent opacity-60 pointer-events-none" />
      </motion.section>

      {/* Dynamic Courses Loop from Supabase */}
      {courses.map((course) => (
        <motion.section
          key={course.id}
          variants={itemVariants}
          whileHover={{ scale: 1.015, y: -3 }}
          transition={cardSpring}
          className="group relative rounded-3xl bg-zinc-900/40 border border-zinc-800 p-6 flex flex-col justify-between cursor-pointer overflow-hidden will-change-transform"
        >
          {/* Subtle hover gradient illumination mesh */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-zinc-800/60 border border-zinc-700/40 text-purple-400 group-hover:text-purple-300 transition-colors duration-200">
              <DynamicIcon name={course.icon_name} className="w-5 h-5" />
            </div>
            <span className="text-[10px] tracking-widest font-mono text-zinc-500">MODULE</span>
          </div>

          <div>
            <h3 className="text-base font-medium text-zinc-200 group-hover:text-white transition-colors duration-200 mb-4 line-clamp-1">
              {course.title}
            </h3>
            
            {/* Animated custom progress track */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-zinc-400">
                <span>Progress</span>
                <span className="text-zinc-200 font-bold">{course.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      {/* Activity Tile: Custom Mock Heatmap / Contribution UI */}
      <motion.section
        variants={itemVariants}
        className="lg:col-span-3 row-span-1 rounded-3xl bg-zinc-900/20 border border-zinc-800/80 p-6 flex flex-col justify-between"
      >
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-mono text-zinc-400 tracking-wider">WEEKLY INTEGRATION METRICS</h4>
          <span className="text-[11px] text-zinc-500">Updated live</span>
        </div>
        
        {/* Simulating a clean, modern canvas data display bar matrix */}
        <div className="flex gap-2 items-end h-20 px-2">
          {Array.from({ length: 28 }).map((_, idx) => {
            const heightValue = Math.max(15, Math.abs(Math.sin(idx * 0.4) * 100));
            return (
              <div 
                key={idx} 
                className="flex-1 bg-zinc-800/80 rounded-md hover:bg-purple-500/80 transition-colors duration-150"
                style={{ height: `${heightValue}%` }}
              />
            );
          })}
        </div>
      </motion.section>
    </motion.div>
  );
}