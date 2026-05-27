import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../atoms/Logo';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-24 text-center bg-white dark:bg-bg-dark transition-colors duration-300">
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Logo centered matching the mockup */}
        <div className="inline-flex mb-10 select-none">
          <Logo size={200} showText={false} />
        </div>

        {/* Heading Statement with exact gradient highlights */}
        <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] sm:leading-[1.15] tracking-tight text-slate-900 dark:text-slate-50 max-w-4xl mx-auto mb-6">
          Advancing frontiers in{' '}
          <span className="text-primary font-extrabold bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
            Artificial Intelligence
          </span>{' '}
          and{' '}
          <span className="text-secondary font-extrabold bg-gradient-to-r from-secondary to-cyan-400 bg-clip-text text-transparent">
            Computer Vision
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed font-sans font-medium">
          Interdisciplinary laboratory dedicated to high-impact scientific research, 
          developing cutting-edge computer vision solutions, and training top-tier 
          researchers in medical imaging diagnosis and deep learning.
        </p>

        {/* Action button & label aligned horizontally like base image */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link to="/join-us/contact">
            <Button
              variant="primary"
              size="lg"
              icon={<Icon name="chevron-right" size={16} className="group-hover:translate-x-0.5 transition-transform" />}
              className="group py-3.5 px-7 text-sm shrink-0 shadow-lg"
            >
              Join Us
            </Button>
          </Link>
          <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 font-sans tracking-wide">
            For students, engineers, and researchers.
          </span>
        </div>

      </div>
    </section>
  );
};
