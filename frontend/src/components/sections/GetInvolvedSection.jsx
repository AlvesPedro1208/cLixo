import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Users, Heart, MapPin, Camera } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const GetInvolvedSection = () => {
  const { t } = useTranslation();

  const involvementOptions = [
    {
      icon: <Camera className="h-10 w-10 text-primary" />,
      title: t('getInvolvedSection.option1_title'),
      description: t('getInvolvedSection.option1_description'),
      buttonText: t('getInvolvedSection.option1_button'),
      actionId: '#data-collection',
      color: 'border-primary hover:bg-primary/10',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: <Users className="h-10 w-10 text-secondary" />,
      title: t('getInvolvedSection.option2_title'),
      description: t('getInvolvedSection.option2_description'),
      buttonText: t('getInvolvedSection.option2_button'),
      actionId: '#connect-groups',
      color: 'border-secondary hover:bg-secondary/10',
      gradient: 'from-yellow-500 to-amber-500',
    },
    {
      icon: <MapPin className="h-10 w-10 text-accent" />,
      title: t('getInvolvedSection.option3_title'),
      description: t('getInvolvedSection.option3_description'),
      buttonText: t('getInvolvedSection.option3_button'),
      actionId: '#cta',
      color: 'border-accent hover:bg-accent/10',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: <Heart className="h-10 w-10 text-blue-500" />,
      title: t('getInvolvedSection.option4_title'),
      description: t('getInvolvedSection.option4_description'),
      buttonText: t('getInvolvedSection.option4_button'),
      actionId: '#cta',
      color: 'border-blue-500 hover:bg-blue-500/10',
      gradient: 'from-blue-500 to-indigo-500',
    },
  ];

  const scrollToTarget = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId.substring(1));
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
    <section id="get-involved" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('getInvolvedSection.title')} <span className="gradient-text-green-yellow">{t('getInvolvedSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            {t('getInvolvedSection.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {involvementOptions.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`bg-background dark:bg-slate-800/50 p-8 rounded-xl card-shadow hover-lift flex flex-col text-center items-center border-t-4 ${option.color}`}
            >
              <div className={`mb-6 p-4 rounded-full bg-gradient-to-br ${option.gradient} text-white shadow-md`}>
                {option.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-foreground dark:text-white">{option.title}</h3>
              <p className="text-foreground/70 dark:text-slate-400 leading-relaxed mb-6 flex-grow">{option.description}</p>
              <Button
                variant="outline"
                className={`w-full sm:w-auto ${option.color} text-current font-semibold`}
                onClick={(e) => scrollToTarget(e, option.actionId)}
              >
                {option.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <img
            alt="Menino com roupa de proteção e luvas azuis aponta para um tênis sujo encontrado na natureza."
            className="max-w-md mx-auto rounded-lg shadow-lg mb-8 object-cover h-[450px] w-full"
            src="https://storage.googleapis.com/hostinger-horizons-assets-prod/235c8150-d13b-4d8f-9b0d-915a078d088d/bc2bb57c02d3c8c3fdbfe9aa72abd5e1.jpg" />
          <p className="text-xl font-medium text-foreground dark:text-slate-200 mb-4">
            {t('getInvolvedSection.cta_text')}
          </p>
          <Button
            size="lg"
            className="text-lg bg-gradient-to-r from-primary to-green-600 hover:opacity-90 transition-opacity text-primary-foreground shadow-lg hover-lift"
            onClick={(e) => scrollToTarget(e, '#data-collection')}
          >
            {t('getInvolvedSection.cta_button')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;