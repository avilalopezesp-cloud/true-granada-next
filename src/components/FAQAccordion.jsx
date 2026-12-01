'use client';

import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { FAQS } from '@/data/faq';

export default function FAQAccordion() {
  const { lang } = useLanguage();
  const faqs = FAQS[lang];
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mx-auto max-w-[760px]">
      {faqs.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q} className="border-b border-black/10">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-5 py-5 text-left"
            >
              <span className="font-serif text-[17px] font-bold text-ink sm:text-[19px]">{item.q}</span>
              <span
                className={`relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold2 transition-transform duration-300 ${
                  open ? 'rotate-45' : ''
                }`}
              >
                <span className="absolute h-[1.5px] w-3 bg-current" />
                <span className="absolute h-3 w-[1.5px] bg-current" />
              </span>
            </button>
            <div className="grid transition-[grid-template-rows] duration-300 ease-in-out" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <p className="max-w-[640px] pb-5 text-[15px] leading-[1.75] text-ink2">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
