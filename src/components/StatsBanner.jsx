import React from "react";
import { motion } from "framer-motion";
import { stats } from "../constants";
import { Award, Code, Cpu, BookOpen } from "lucide-react";

const getIcon = (index) => {
  switch (index) {
    case 0:
      return <Award className='w-6 h-6 text-[#ff5ed1]' />;
    case 1:
      return <Code className='w-6 h-6 text-[#915eff]' />;
    case 2:
      return <Cpu className='w-6 h-6 text-[#3b82f6]' />;
    case 3:
      return <BookOpen className='w-6 h-6 text-[#00cea8]' />;
    default:
      return <Code className='w-6 h-6 text-[#915eff]' />;
  }
};

const StatsBanner = () => {
  return (
    <div className='w-full max-w-7xl mx-auto px-6 sm:px-12 py-10'>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6'>
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className='relative group overflow-hidden rounded-2xl glassmorphism p-5 sm:p-6 border border-white/10 hover:border-white/20 transition-all duration-300 card-glow'
          >
            <div className='flex items-center justify-between mb-3'>
              <span className='text-3xl sm:text-4xl font-black text-white tracking-tight group-hover:text-[#915eff] transition-colors'>
                {item.value}
              </span>
              <div className='p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform'>
                {getIcon(index)}
              </div>
            </div>
            <p className='text-white font-semibold text-sm sm:text-base'>
              {item.label}
            </p>
            <p className='text-secondary text-xs mt-1'>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsBanner;
