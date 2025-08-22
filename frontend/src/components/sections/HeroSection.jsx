import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Camera, Users, BarChart3, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t } = useTranslation();

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId.substring(1));
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 min-h-screen flex items-center section-padding overflow-hidden">
      <div className="custom-shape-divider-bottom-1701290830">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {t('heroSection.title')} <span className="gradient-text-green-yellow">{t('heroSection.subtitle')}</span>
            </motion.h1>
            <motion.p
              className="text-lg sm:text-xl text-foreground/80 dark:text-slate-300 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {t('heroSection.description')}
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button
                size="lg"
                className="text-lg bg-gradient-to-r from-primary to-green-600 hover:opacity-90 transition-opacity text-primary-foreground shadow-lg hover-lift"
                onClick={(e) => scrollToSection(e, '#data-collection')}
              >
                {t('heroSection.primary_button')} <Camera className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg border-primary text-primary hover:bg-primary/10 dark:border-secondary dark:text-secondary dark:hover:bg-secondary/10 shadow-lg hover-lift"
                onClick={(e) => scrollToSection(e, '#get-involved')}
              >
                {t('heroSection.secondary_button')} <Users className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm text-foreground/70 dark:text-slate-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="flex items-center">
                <Camera className="h-5 w-5 mr-2 text-primary" />
                <span>{t('heroSection.feature1')}</span>
              </div>
              <div className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                <span>{t('heroSection.feature2')}</span>
              </div>
              <div className="flex items-center">
                <ShieldCheck className="h-5 w-5 mr-2 text-primary" />
                <span>{t('heroSection.feature3')}</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-20 dark:opacity-30 rounded-full blur-3xl blob-animation"></div>
            <img
              alt="Grupo de voluntários do Angra Surf Club sorrindo e posando para foto na praia após ação de limpeza."
              className="relative w-full max-w-lg mx-auto rounded-xl shadow-2xl object-cover h-[450px]"
              src="https://storage.googleapis.com/hostinger-horizons-assets-prod/235c8150-d13b-4d8f-9b0d-915a078d088d/26f57301e892ae4f28c9b83e6fb37a84.jpg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;