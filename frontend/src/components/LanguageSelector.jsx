import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const languages = [
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center space-x-1">
      {languages.map((lang) => (
        <Button
          key={lang.code}
          variant="ghost"
          size="icon"
          onClick={() => changeLanguage(lang.code)}
          className={cn(
            'rounded-full transition-transform transform hover:scale-110',
            i18n.language.startsWith(lang.code) ? 'opacity-100 scale-110' : 'opacity-50'
          )}
          aria-label={`Change language to ${lang.name}`}
        >
          <span className="text-xl">{lang.flag}</span>
        </Button>
      ))}
    </div>
  );
};

export default LanguageSelector;