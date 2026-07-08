import React from 'react';
import { Check } from 'lucide-react';

export const Timeline = ({ steps, activeStep = 1 }) => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-border-light" aria-hidden="true" />
      <div className="space-y-6 relative">
        {steps.map((step, idx) => {
          const isCompleted = idx < activeStep;
          const isActive = idx === activeStep;
          
          return (
            <div key={idx} className="flex items-start">
              <div 
                className={`relative z-10 flex items-center justify-center w-8.5 h-8.5 rounded-full border-2 transition-colors duration-300 ${
                  isCompleted 
                    ? 'bg-secondary border-secondary text-card-white' 
                    : isActive 
                    ? 'bg-card-white border-primary text-secondary ring-4 ring-accent-light' 
                    : 'bg-card-white border-border-light text-muted-gray'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="text-xs font-semibold">{idx + 1}</span>
                )}
              </div>
              <div className="ml-4 pt-1">
                <h4 className={`text-sm font-semibold font-body ${isActive ? 'text-secondary' : 'text-text-dark'}`}>
                  {step.title}
                </h4>
                <p className="text-xs text-muted-gray mt-0.5 leading-relaxed font-body">
                  {step.description}
                </p>
                {step.date && (
                  <span className="text-[10px] bg-bg-light text-muted-gray px-2 py-0.5 rounded-[4px] mt-1.5 inline-block border border-border-light">
                    {step.date}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
