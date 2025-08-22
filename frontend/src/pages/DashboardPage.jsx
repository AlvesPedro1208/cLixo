import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { PartyPopper, LogOut } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const DashboardPage = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleLogout = async () => {
    await signOut();
    toast({
      title: t('dashboardPage.toastLogoutTitle'),
      description: t('dashboardPage.toastLogoutDescription'),
    });
    navigate('/login');
  };

  return (
    <>
      <Helmet>
        <title>{t('dashboardPage.title')}</title>
        <meta name="description" content={t('dashboardPage.description')} />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0, 0.71, 0.2, 1.01]
          }}
          className="max-w-md w-full"
        >
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
            <PartyPopper className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">{t('dashboardPage.welcome')} {profile?.username || user?.email}!</h1>
          <p className="text-foreground/80 dark:text-slate-300 mb-8">
            {t('dashboardPage.welcomeMessage')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/">{t('dashboardPage.homeButton')}</Link>
            </Button>
            <Button onClick={handleLogout} size="lg" variant="destructive">
              <LogOut className="mr-2 h-5 w-5" /> {t('dashboardPage.logoutButton')}
            </Button>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default DashboardPage;