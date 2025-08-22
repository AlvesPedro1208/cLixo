import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from 'react-i18next';

const FAQSection = () => {
  const { t } = useTranslation();
  
  const faqData = [
    { question: t('faqSection.q1'), answer: t('faqSection.a1') },
    { question: t('faqSection.q2'), answer: t('faqSection.a2') },
    { question: t('faqSection.q3'), answer: t('faqSection.a3') },
    { question: t('faqSection.q4'), answer: t('faqSection.a4') },
    { question: t('faqSection.q5'), answer: t('faqSection.a5') },
    { question: t('faqSection.q6'), answer: t('faqSection.a6') },
  ];

  return (
    <section id="faq" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('faqSection.title')} <span className="gradient-text-green-yellow">{t('faqSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            {t('faqSection.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqData.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="bg-background dark:bg-slate-800/50 rounded-lg shadow-md px-6 transition-all duration-300 hover:shadow-lg"
              >
                <AccordionTrigger className="text-left text-lg font-medium text-foreground dark:text-white hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-offset-slate-800 rounded-md">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-foreground/70 dark:text-slate-400 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-foreground/80 dark:text-slate-300 mb-4">
            {t('faqSection.unanswered_question')}
          </p>
          <a
            href="#cta"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('cta');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-primary dark:text-secondary font-semibold hover:underline text-lg"
          >
            {t('faqSection.contact_us_link')}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;