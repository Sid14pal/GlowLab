import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export const AccordionItem = ({ title, children, isOpen, onToggle, id }) => {
  return (
    <div className="border-b border-border-light py-4">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        id={`accordion-btn-${id}`}
        onClick={onToggle}
        className="w-full flex justify-between items-center text-left py-2 font-body font-medium text-text-dark hover:text-primary transition-colors focus:outline-none cursor-pointer"
      >
        <span className="text-base tracking-wide font-medium">{title}</span>
        <span className="ml-4 flex-shrink-0 text-muted-gray">
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-content-${id}`}
            role="region"
            aria-labelledby={`accordion-btn-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-4 text-sm text-muted-gray leading-relaxed font-body">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Accordion = ({ items, className = '' }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`space-y-1 ${className}`}>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          id={idx}
          title={item.title}
          isOpen={openIndex === idx}
          onToggle={() => handleToggle(idx)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;
