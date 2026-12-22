import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Componente de sección colapsable para FilterSidebar
 */
export const CollapsibleSection = ({ title, id, children, isExpanded, onToggle }) => {
    const MotionDiv = motion.div;

    return (
        <div className="border-b border-gray-200 pb-4">
            <button
                onClick={() => onToggle(id)}
                className="flex items-center justify-between w-full py-3 text-left"
            >
                <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
                {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
            </button>
            <AnimatePresence>
                {isExpanded && (
                    <MotionDiv
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-2 space-y-3">{children}</div>
                    </MotionDiv>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CollapsibleSection;
