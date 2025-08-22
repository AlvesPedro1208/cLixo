import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2, Trash2 as AppIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LoginPage = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [view, setView] = useState('signIn'); // 'signIn', 'signUp', 'forgotPassword'
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (view === 'signUp') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username },
        },
      });
      if (error) {
        toast({ title: t('loginPage.toast.signupErrorTitle'), description: error.message, variant: 'destructive' });
      } else {
        toast({ title: t('loginPage.toast.signupSuccessTitle'), description: t('loginPage.toast.signupSuccessDescription') });
        setView('signIn');
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast({ title: t('loginPage.toast.loginErrorTitle'), description: t('loginPage.toast.loginErrorDescription'), variant: 'destructive' });
      } else {
        toast({ title: t('loginPage.toast.loginSuccessTitle'), description: t('loginPage.toast.loginSuccessDescription') });
        navigate('/');
      }
    }
    setLoading(false);
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/`,
    });
    if (error) {
      toast({ title: t('loginPage.toast.recoveryErrorTitle'), description: error.message, variant: 'destructive' });
    } else {
      toast({ title: t('loginPage.toast.recoverySuccessTitle'), description: t('loginPage.toast.recoverySuccessDescription') });
      setView('signIn');
    }
    setLoading(false);
  };

  const renderTitle = () => {
    switch (view) {
      case 'signUp': return t('loginPage.createAccountTitle');
      case 'forgotPassword': return t('loginPage.recoverPasswordTitle');
      default: return t('loginPage.loginTitle');
    }
  };

  const renderDescription = () => {
    switch (view) {
        case 'signUp': return t('loginPage.createAccountDescription');
        case 'forgotPassword': return t('loginPage.recoverPasswordDescription');
        default: return t('loginPage.loginDescription');
    }
  };

  return (
    <>
      <Helmet>
        <title>{renderTitle()} - cLixô</title>
        <meta name="description" content="Acesse sua conta, crie um novo cadastro ou recupere sua senha na plataforma cLixô." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-md space-y-8">
            <div className="text-center">
                <Link to="/" className="inline-flex items-center justify-center space-x-2">
                    <AppIcon className="h-10 w-10 text-primary" />
                    <span className="text-3xl font-bold gradient-text-green-yellow">cLixô</span>
                </Link>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
            <Card className="card-shadow">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight">{renderTitle()}</CardTitle>
                    <CardDescription className="pt-2">{renderDescription()}</CardDescription>
                </CardHeader>
                <CardContent>
                    {view === 'forgotPassword' ? (
                        <form onSubmit={handlePasswordReset}>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">{t('loginPage.emailLabel')}</Label>
                                    <Input id="email" type="email" placeholder="seu@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
                                </div>
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {t('loginPage.submitRecovery')}
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4">
                                {view === 'signUp' && (
                                <div className="grid gap-2">
                                    <Label htmlFor="username">{t('loginPage.usernameLabel')}</Label>
                                    <Input id="username" type="text" placeholder="seunome" required value={username} onChange={(e) => setUsername(e.target.value)} disabled={loading} />
                                </div>
                                )}
                                <div className="grid gap-2">
                                    <Label htmlFor="email">{t('loginPage.emailLabel')}</Label>
                                    <Input id="email" type="email" placeholder="seu@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">{t('loginPage.passwordLabel')}</Label>
                                    <Input id="password" type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
                                </div>
                                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-green-600 hover:opacity-90 text-primary-foreground" disabled={loading}>
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {view === 'signUp' ? t('loginPage.submitSignup') : t('loginPage.submitLogin')}
                                </Button>
                            </div>
                        </form>
                    )}
                    <div className="mt-4 text-center text-sm">
                        {view === 'signIn' && (
                        <>
                            {t('loginPage.noAccount')}{' '}
                            <Button variant="link" onClick={() => setView('signUp')} className="p-0 h-auto">{t('loginPage.signupLink')}</Button>
                            <span className="mx-2 text-muted-foreground">|</span>
                            <Button variant="link" onClick={() => setView('forgotPassword')} className="p-0 h-auto">{t('loginPage.forgotPasswordLink')}</Button>
                        </>
                        )}
                        {view === 'signUp' && (
                        <>
                            {t('loginPage.hasAccount')}{' '}
                            <Button variant="link" onClick={() => setView('signIn')} className="p-0 h-auto">{t('loginPage.loginLink')}</Button>
                        </>
                        )}
                         {view === 'forgotPassword' && (
                        <>
                           {t('loginPage.rememberedPassword')}{' '}
                            <Button variant="link" onClick={() => setView('signIn')} className="p-0 h-auto">{t('loginPage.loginLink')}</Button>
                        </>
                        )}
                    </div>
                </CardContent>
            </Card>
            </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;