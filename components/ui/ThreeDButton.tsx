import React from 'react';
import { motion } from 'framer-motion';

interface ThreeDButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  icon?: React.ReactNode;
}

export const ThreeDButton: React.FC<ThreeDButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  
  const baseStyles = "relative px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-oxford text-white border-b-4 border-slate-900 active:border-b-0 active:translate-y-1 hover:bg-slate-800 shadow-[0_4px_14px_0_rgba(197,160,89,0.39)] hover:shadow-[0_6px_20px_rgba(197,160,89,0.23)]",
    outline: "bg-transparent text-white border-2 border-gold border-b-4 active:border-b-2 active:translate-y-[2px] hover:bg-gold/10",
    ghost: "bg-transparent text-slate-300 hover:text-gold hover:bg-white/5",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};