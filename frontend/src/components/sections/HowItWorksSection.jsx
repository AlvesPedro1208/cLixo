import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Users, BarChart3, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HowItWorksSection = () => {
  const { t } = useTranslation();

  const steps = [
    {
      icon: <Camera className="h-12 w-12 text-primary" />,
      title: t('howItWorksSection.step1_title'),
      description: t('howItWorksSection.step1_description'),
      color: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      icon: <Users className="h-12 w-12 text-secondary" />,
      title: t('howItWorksSection.step2_title'),
      description: t('howItWorksSection.step2_description'),
      color: 'bg-yellow-100 dark:bg-yellow-900/30',
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-accent" />,
      title: t('howItWorksSection.step3_title'),
      description: t('howItWorksSection.step3_description'),
      color: 'bg-orange-100 dark:bg-orange-900/30',
    },
    {
      icon: <AlertTriangle className="h-12 w-12 text-blue-500" />,
      title: t('howItWorksSection.step4_title'),
      description: t('howItWorksSection.step4_description'),
      color: 'bg-blue-100 dark:bg-blue-900/30',
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('howItWorksSection.title')} <span className="gradient-text-green-yellow">{t('howItWorksSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            {t('howItWorksSection.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`p-8 rounded-xl card-shadow hover-lift flex flex-col ${step.color} dark:bg-opacity-80`}
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${step.color} border-2 border-current`}>
                   {React.cloneElement(step.icon, { className: `${step.icon.props.className} text-current`})}
                </div>
                <h3 className="text-2xl font-semibold text-foreground dark:text-white">{step.title}</h3>
              </div>
              <p className="text-foreground/70 dark:text-slate-400 leading-relaxed flex-grow">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <img
            alt="Voluntários do Angra Surf Club em ação de limpeza de praia, recolhendo lixo e sorrindo."
            className="max-w-3xl mx-auto rounded-lg shadow-lg"
            src="https://storage.googleapis.com/hostinger-horizons-assets-prod/235c8150-d13b-4d8f-9b0d-915a078d088d/af270b710078cfd9fc00cc90628f943a.jpg" />
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;