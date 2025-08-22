import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Trash2 as AppIcon, Sun, Moon, LogOut, LayoutDashboard, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '@/components/LanguageSelector';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();

  const navLinks = [
    { href: '/#data-collection', label: t('nav.register_waste') },
    { href: '/#impact-map', label: t('nav.impact_map') },
    { href: '/#how-it-works', label: t('nav.how_it_works') },
    { href: '/#recycling-partners', label: t('nav.partners') },
    { href: '/#about', label: t('nav.about_us') },
    { href: '/#faq', label: t('nav.faq') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = async () => {
    await signOut();
    toast({
      title: t('nav.logout_success_title'),
      description: t('nav.logout_success_description'),
    });
    navigate('/');
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const elementId = sectionId.split('#')[1];
    if (location.pathname !== '/' || !elementId) {
      navigate(`/${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) {
           const offset = 80;
           const bodyRect = document.body.getBoundingClientRect().top;
           const elementRect = el.getBoundingClientRect().top;
           const elementPosition = elementRect - bodyRect;
           const offsetPosition = elementPosition - offset;
           window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    } else {
        const element = document.getElementById(elementId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen ? 'bg-background/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AppIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold gradient-text-green-yellow">cLixô</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Button
                key={link.label}
                variant="link"
                asChild
                className="text-foreground/80 hover:text-primary transition-colors duration-300 font-medium text-sm"
              >
                <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                  {link.label}
                </a>
              </Button>
            ))}
            <div className="w-px h-6 bg-border mx-2"></div>
            <LanguageSelector />
            <Button onClick={toggleTheme} variant="ghost" size="icon">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <div className="w-px h-6 bg-border mx-2"></div>
            {user ? (
               <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-foreground/80">{t('nav.hello_agent', { agent: profile?.username || 'Agente' })}</span>
                <Button asChild variant="ghost" size="icon" title={t('nav.dashboard')}>
                  <Link to="/dashboard">
                    <LayoutDashboard className="h-5 w-5" />
                  </Link>
                </Button>
                <Button onClick={handleLogout} variant="outline" size="sm" title={t('nav.logout')} className="border-destructive text-destructive hover:bg-destructive/10">
                  <LogOut className="h-4 w-4 md:mr-2" />
                  <span className="hidden lg:inline">{t('nav.logout')}</span>
                </Button>
               </div>
            ) : (
                <Button asChild>
                  <Link to="/login">
                    <LogIn className="mr-2 h-4 w-4" /> {t('nav.login')}
                  </Link>
                </Button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <LanguageSelector />
            <Button onClick={toggleTheme} variant="ghost" size="icon" className="mr-2">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-background/95 dark:bg-slate-900/95 shadow-xl"
          >
            <div className="px-4 pt-2 pb-4 space-y-3 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-border pt-4 mt-4 space-y-3">
                 {user ? (
                   <>
                    <Button asChild variant="ghost" className="w-full justify-start text-base font-medium">
                      <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                        <LayoutDashboard className="mr-2 h-5 w-5" /> {t('nav.dashboard')}
                      </Link>
                    </Button>
                    <Button onClick={() => { handleLogout(); setIsOpen(false); }} variant="destructive" className="w-full justify-start text-base font-medium">
                      <LogOut className="mr-2 h-5 w-5" /> {t('nav.logout')}
                    </Button>
                   </>
                 ) : (
                    <Button asChild className="w-full">
                      <Link to="/login" onClick={() => setIsOpen(false)}>
                        <LogIn className="mr-2 h-5 w-5" /> {t('nav.login')} / Criar Conta
                      </Link>
                    </Button>
                 )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;