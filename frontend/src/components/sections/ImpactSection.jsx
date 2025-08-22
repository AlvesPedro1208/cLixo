import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Briefcase, MapPinned, ArrowRight, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const AnimatedCounter = ({ targetValue, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      setCount(Math.floor(percentage * targetValue));
      if (progress < duration) {
        requestAnimationFrame(animateCount);
      }
    };
    requestAnimationFrame(animateCount);
  }, [targetValue, duration]);

  return <span>{count.toLocaleString()}</span>;
};


const ImpactSection = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  
  const impactStats = [
    {
      icon: <Database className="h-10 w-10 md:h-12 md:w-12 text-primary" />,
      targetValue: 1203,
      label: t('impactSection.stat1_label'),
      description: t('impactSection.stat1_desc'),
      color: 'text-primary',
    },
    {
      icon: <Users className="h-10 w-10 md:h-12 md:w-12 text-teal-500" />,
      targetValue: 85,
      label: t('impactSection.stat2_label'),
      description: t('impactSection.stat2_desc'),
      color: 'text-teal-500',
    },
    {
      icon: <Briefcase className="h-10 w-10 md:h-12 md:w-12 text-secondary" />,
      targetValue: 67,
      label: t('impactSection.stat3_label'),
      description: t('impactSection.stat3_desc'),
      color: 'text-secondary',
    },
    {
      icon: <MapPinned className="h-10 w-10 md:h-12 md:w-12 text-accent" />,
      targetValue: 250,
      label: t('impactSection.stat4_label'),
      description: t('impactSection.stat4_desc'),
      color: 'text-accent',
    },
  ];

  const handleViewReport = () => {
    toast({
      title: t('impactSection.toast_soon_title'),
      description: t('impactSection.toast_soon_description'),
    });
  };

  return (
    <section id="impact" className="section-padding bg-background dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('impactSection.title')} <span className="gradient-text-green-yellow">{t('impactSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            {t('impactSection.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {impactStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl card-shadow hover-lift text-center flex flex-col items-center"
            >
              <div className={`mb-4 ${stat.color}`}>
                {stat.icon}
              </div>
              <p className={`text-3xl md:text-4xl font-extrabold mb-1 ${stat.color}`}>
                <AnimatedCounter targetValue={stat.targetValue} />
              </p>
              <p className="text-sm font-semibold text-foreground/90 dark:text-slate-200 mb-1">{stat.label}</p>
              <p className="text-xs text-foreground/70 dark:text-slate-400">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-green-500 to-teal-600 dark:from-green-600 dark:to-teal-700 p-8 md:p-12 rounded-xl shadow-xl text-white">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-2/3 mb-8 lg:mb-0 lg:pr-10 text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('impactSection.cta_title')}</h3>
                <p className="mb-6 leading-relaxed text-lg">
                  {t('impactSection.cta_description')}
                </p>
                <button
                  onClick={handleViewReport}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-primary bg-white hover:bg-green-50 transition-colors"
                >
                  {t('impactSection.cta_button')} <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
              <div className="lg:w-1/3 flex justify-center">
                 <img
                  alt="Voluntários do Angra Surf Club carregando um barco com sacos de lixo coletado na praia."
                  className="rounded-lg shadow-lg w-full max-w-sm h-auto object-contain"
                  src="https://storage.googleapis.com/hostinger-horizons-assets-prod/235c8150-d13b-4d8f-9b0d-915a078d088d/6de5257b151527d0dff83d5e76ec8f24.jpg" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;