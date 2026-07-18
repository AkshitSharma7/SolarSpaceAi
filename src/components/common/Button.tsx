import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  to, 
  onClick, 
  className = '', 
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-solar-500 focus:ring-offset-2 focus:ring-offset-[#242424]";
  
  const variants = {
    primary: "bg-solar-500 text-black hover:bg-solar-400",
    secondary: "bg-gray-800 text-white hover:bg-gray-700",
    outline: "border-2 border-solar-500 text-solar-500 hover:bg-solar-500 hover:text-black"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button 
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={onClick} 
      className={combinedClassName}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export default Button;
