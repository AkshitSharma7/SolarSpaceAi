import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Globe, Calculator, FileText, Zap, BarChart } from 'lucide-react';
import Button from '../components/common/Button';

const LandingPage: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const features = [
    {
      icon: <Globe className="w-8 h-8 text-solar-500 mb-4" />,
      title: "Global Climate Data",
      description: "Direct integration with NASA POWER API for accurate, location-specific solar irradiance and weather data."
    },
    {
      icon: <Calculator className="w-8 h-8 text-solar-500 mb-4" />,
      title: "Smart Solar Sizing",
      description: "Intelligently calculate the optimal solar plant size based on your roof area and energy potential."
    },
    {
      icon: <Zap className="w-8 h-8 text-solar-500 mb-4" />,
      title: "Financial Insights",
      description: "Estimate daily, monthly, and yearly generation, along with savings and payback period."
    },
    {
      icon: <FileText className="w-8 h-8 text-solar-500 mb-4" />,
      title: "AI-Narrated Reports",
      description: "Export a comprehensive PDF report with AI-generated narratives summarizing your solar suitability."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#1a1a1a]">

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Hero Section */}
        <motion.div 
          className="max-w-4xl mx-auto text-center mb-24"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
            variants={itemVariants}
          >
            Harness the Power of the <span className="text-solar-500">Sun</span>
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Instantly evaluate solar potential for any location on Earth. Get expert sizing, financial forecasts, and AI-generated PDF reports in seconds.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Button to="/location" size="lg" className="w-full sm:w-auto shadow-lg shadow-solar-500/20 group">
              Start Your Analysis
              <BarChart className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div 
          className="max-w-6xl mx-auto w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-16">
            <motion.h2 className="text-3xl md:text-4xl font-bold mb-4" variants={itemVariants}>
              Everything You Need
            </motion.h2>
            <motion.p className="text-gray-400 max-w-2xl mx-auto" variants={itemVariants}>
              A complete suite of tools to analyze, size, and export solar plant recommendations without writing a line of code or setting up a backend.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx} 
                className="bg-[#242424] border border-gray-800 p-8 rounded-2xl hover:border-solar-500/50 transition-colors duration-300"
                variants={itemVariants}
              >
                {feature.icon}
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-gray-800 py-8 text-center text-gray-500 text-sm mt-auto">
        <p>Built as a frontend-only application using Vite, React, and NASA POWER API.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
