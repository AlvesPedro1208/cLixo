import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Users, Link2, Map, Globe } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const ConnectGroupsSection = () => {
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleConnectClick = (groupName) => {
    toast({
      title: t('connectGroupsSection.toast_soon_title'),
      description: t('connectGroupsSection.toast_soon_description', { groupName }),
      variant: "default",
    });
  };
  
  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('cta');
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

  const groups = [
    {
      name: t('connectGroupsSection.group1_name'),
      description: t('connectGroupsSection.group1_description'),
      logo: <Globe className="h-12 w-12 text-blue-500" />,
      actionText: t('connectGroupsSection.group1_action'),
      imageDescription: "Voluntários do grupo Guardiões da Costa reunidos em uma praia após uma ação de limpeza, sorrindo e segurando sacos de lixo.",
      imageUrl:"https://images.unsplash.com/photo-1564413708189-0878625a51f3"
    },
    {
      name: t('connectGroupsSection.group2_name'),
      description: t('connectGroupsSection.group2_description'),
      logo: <Map className="h-12 w-12 text-green-700" />,
      actionText: t('connectGroupsSection.group2_action'),
      imageDescription: "Grupo de caminhantes do Sentinelas da Montanha em uma trilha, observando a paisagem e coletando dados.",
      imageUrl:"https://images.unsplash.com/photo-1519904533801-dacf49d0ed22"
    },
    {
      name: t('connectGroupsSection.group3_name'),
      description: t('connectGroupsSection.group3_description'),
      logo: <Users className="h-12 w-12 text-teal-500" />,
      actionText: t('connectGroupsSection.group3_action'),
      imageDescription: "Membros do SOS Rios Limpos coletando amostras de água em um rio e removendo lixo das margens.",
      imageUrl:"https://images.unsplash.com/photo-1619883643384-9f90951c70e3"
    }
  ];

  return (
    <section id="connect-groups" className="section-padding bg-slate-100 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('connectGroupsSection.title')} <span className="gradient-text-green-yellow">{t('connectGroupsSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            {t('connectGroupsSection.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {groups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background dark:bg-slate-800/70 p-6 rounded-xl card-shadow hover-lift flex flex-col"
            >
              <div className="flex items-center mb-4">
                <div className="mr-4 p-2 bg-slate-200 dark:bg-slate-700 rounded-full">
                  {group.logo}
                </div>
                <h3 className="text-xl font-semibold text-foreground dark:text-white">{group.name}</h3>
              </div>
              <img  
                alt={group.imageDescription}
                className="rounded-md shadow-sm w-full h-48 object-cover mb-4" 
                src={group.imageUrl} />
              <p className="text-foreground/70 dark:text-slate-400 leading-relaxed mb-6 flex-grow">{group.description}</p>
              <Button 
                onClick={() => handleConnectClick(group.name)}
                variant="outline"
                className="w-full mt-auto border-primary text-primary hover:bg-primary/10"
              >
                <Link2 className="mr-2 h-5 w-5" /> {group.actionText}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center bg-gradient-to-r from-primary/80 to-green-600/80 dark:from-primary/70 dark:to-green-700/70 p-8 md:p-12 rounded-xl shadow-xl"
        >
          <h3 className="text-2xl font-bold text-white mb-4">{t('connectGroupsSection.cta_title')}</h3>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-xl mx-auto">
            {t('connectGroupsSection.cta_description')}
          </p>
          <Button 
            size="lg" 
            className="text-lg bg-yellow-400 hover:bg-yellow-500 text-green-800 font-bold shadow-lg hover-lift"
            onClick={scrollToContact}
          >
            {t('connectGroupsSection.cta_button')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ConnectGroupsSection;