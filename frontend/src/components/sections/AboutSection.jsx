import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AboutSection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Target className="h-10 w-10 text-primary mb-4" />,
      title: t('aboutSection.feature1_title'),
      description: t('aboutSection.feature1_description'),
    },
    {
      icon: <Users className="h-10 w-10 text-secondary mb-4" />,
      title: t('aboutSection.feature2_title'),
      description: t('aboutSection.feature2_description'),
    },
    {
      icon: <Zap className="h-10 w-10 text-accent mb-4" />,
      title: t('aboutSection.feature3_title'),
      description: t('aboutSection.feature3_description'),
    },
  ];

  return (
    <section id="about" className="section-padding bg-background dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('aboutSection.title')} <span className="gradient-text-green-yellow">{t('aboutSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            <span className="font-semibold">{t('aboutSection.subtitle')}</span> {t('aboutSection.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl card-shadow hover-lift flex flex-col items-center text-center"
            >
              {feature.icon}
              <h3 className="text-2xl font-semibold mb-3 text-foreground dark:text-white">{feature.title}</h3>
              <p className="text-foreground/70 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-col lg:flex-row items-center bg-gradient-to-r from-primary to-green-600 dark:from-primary dark:to-green-700 p-8 md:p-12 rounded-xl shadow-xl"
        >
          <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-10">
            <img
              alt="Voluntário do Angra Surf Club segurando megafone e falando para grupo de pessoas na praia."
              className="rounded-lg shadow-lg w-full h-auto object-cover max-h-96"
              src="https://storage.googleapis.com/hostinger-horizons-assets-prod/235c8150-d13b-4d8f-9b0d-915a078d088d/7a6438990bd154e52aedaa2d2577ef6b.jpg" />
          </div>
          <div className="lg:w-1/2 text-white">
            <h3 className="text-3xl font-bold mb-4">{t('aboutSection.origin_title')}</h3>
            <p className="mb-4 leading-relaxed">
              {t('aboutSection.origin_p1')}
            </p>
            <p className="leading-relaxed">
              {t('aboutSection.origin_p2')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;