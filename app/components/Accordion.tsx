'use client';

import { useState } from 'react';

export type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export default function Accordion({ items, className = '' }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden transition-colors hover:bg-white/10"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between py-4 px-5 text-left"
          >
            <span className="text-white font-medium pr-4">{item.title}</span>
            <span className="text-purple-400 text-xl flex-shrink-0 transition-transform duration-200 ease-out" style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0)' }}>
              +
            </span>
          </button>
          {openIndex === index && (
            <div className="px-5 pb-4 pt-0 border-t border-white/5">
              <p className="text-gray-300 text-sm leading-relaxed pt-2">{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
