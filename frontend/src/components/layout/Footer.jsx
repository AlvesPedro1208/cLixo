import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 as AppIcon, Facebook, Instagram, Twitter, Linkedin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '@/components/LanguageSelector';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook className="h-6 w-6" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="h-6 w-6" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="h-6 w-6" />, href: '#', label: 'Twitter' },
    { icon: <Linkedin className="h-6 w-6" />, href: '#', label: 'LinkedIn' },
  ];

  const footerLinks = [
    {
      title: t('footer.about'),
      links: [
        { label: t('footer.our_mission'), href: '#about' },
        { label: t('nav.how_it_works'), href: '#how-it-works' },
        { label: t('footer.impact'), href: '#impact' },
      ],
    },
    {
      title: t('footer.participate'),
      links: [
        { label: t('nav.register_waste'), href: '#data-collection' },
        { label: t('footer.be_a_volunteer'), href: '#get-involved' },
        { label: t('footer.partnerships'), href: '#get-involved' },
      ],
    },
    {
      title: t('footer.resources'),
      links: [
        { label: t('footer.blog_soon'), href: '#' },
        { label: t('nav.faq'), href: '#faq' },
        { label: t('footer.contact'), href: '#cta' },
      ],
    },
  ];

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
    <footer className="bg-slate-800 dark:bg-slate-900 text-slate-300 section-padding">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="md:col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <AppIcon className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white">cLixô</span>
            </Link>
            <p className="text-sm mb-6 max-w-sm">
              {t('footer.slogan')}
            </p>
            <div className="flex items-center text-sm mb-6">
              <Phone className="h-5 w-5 mr-2 text-primary" />
              <a href="https://wa.me/5524998285801" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors duration-300">{t('footer.whatsapp_contact')}</a>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-slate-400 hover:text-primary transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <p className="text-lg font-semibold text-white mb-4">{section.title}</p>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="text-sm text-slate-400 hover:text-primary hover:underline transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-700 pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <div className="mb-4 sm:mb-0">
            <p className="text-sm text-slate-400">
              {t('footer.copyright', { year: currentYear })}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {t('footer.made_with_love')}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-400 hidden sm:block">Idioma:</span>
            <LanguageSelector />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;