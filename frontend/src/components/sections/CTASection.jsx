import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Send, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CTASection = () => {
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    toast({
      title: t('ctaSection.toast_success_title'),
      description: t('ctaSection.toast_success_description'),
      variant: "default",
    });
    e.target.reset();
  };

  return (
    <section id="cta" className="section-padding bg-gradient-to-br from-primary to-green-600 dark:from-primary dark:to-green-700 text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('ctaSection.title')} <span className="text-yellow-300">{t('ctaSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            {t('ctaSection.description')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-yellow-300">{t('ctaSection.contact_info_title')}</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 mr-3 text-yellow-300" />
                  <a href={`mailto:${t('ctaSection.contact_info_email')}`} className="hover:underline">{t('ctaSection.contact_info_email')}</a>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 mr-3 text-yellow-300" />
                  <a href="https://wa.me/5524998285801" target="_blank" rel="noopener noreferrer" className="hover:underline">{t('ctaSection.contact_info_whatsapp')}</a>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 mr-3 text-yellow-300" />
                  <span>{t('ctaSection.contact_info_location')}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-yellow-300">{t('ctaSection.social_media_title')}</h3>
              <p className="mb-4 text-primary-foreground/90">{t('ctaSection.social_media_description')}</p>
              <div className="flex space-x-4">
                <a href="#" aria-label="Facebook" className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><Facebook className="h-6 w-6 text-white" /></a>
                <a href="#" aria-label="Instagram" className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><Instagram className="h-6 w-6 text-white" /></a>
                <a href="#" aria-label="Twitter" className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><Twitter className="h-6 w-6 text-white" /></a>
              </div>
            </div>
             <div>
                <img  
                  alt="Mapa abstrato com pinos de localização"
                  className="rounded-lg shadow-lg w-full h-auto object-cover max-h-64 opacity-80"
                 src="https://images.unsplash.com/photo-1586448428670-33f1c28fce94" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white/10 dark:bg-slate-800/30 p-8 rounded-xl shadow-2xl glassmorphism"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">{t('ctaSection.form_name_label')}</label>
                <Input id="name" name="name" type="text" required className="bg-white/80 dark:bg-slate-700/80 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 border-transparent focus:ring-yellow-400 focus:border-yellow-400" placeholder={t('ctaSection.form_name_placeholder')} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">{t('ctaSection.form_email_label')}</label>
                <Input id="email" name="email" type="email" required className="bg-white/80 dark:bg-slate-700/80 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 border-transparent focus:ring-yellow-400 focus:border-yellow-400" placeholder={t('ctaSection.form_email_placeholder')} />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-1">{t('ctaSection.form_subject_label')}</label>
                <Input id="subject" name="subject" type="text" required className="bg-white/80 dark:bg-slate-700/80 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 border-transparent focus:ring-yellow-400 focus:border-yellow-400" placeholder={t('ctaSection.form_subject_placeholder')} />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">{t('ctaSection.form_message_label')}</label>
                <Textarea id="message" name="message" rows={5} required className="bg-white/80 dark:bg-slate-700/80 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 border-transparent focus:ring-yellow-400 focus:border-yellow-400" placeholder={t('ctaSection.form_message_placeholder')} />
              </div>
              <div>
                <Button type="submit" size="lg" className="w-full bg-yellow-400 hover:bg-yellow-500 text-green-800 font-bold shadow-lg hover-lift">
                  {t('ctaSection.form_submit_button')} <Send className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;