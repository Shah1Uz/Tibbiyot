import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Building2 } from 'lucide-react';

interface LanguageSelectorProps {
  onLanguageSelected: () => void;
}

export default function LanguageSelector({ onLanguageSelected }: LanguageSelectorProps) {
  const { setLanguage, t } = useLanguage();

  const handleLanguageSelect = (lang: 'uz' | 'ru' | 'en') => {
    setLanguage(lang);
    onLanguageSelected();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 fade-in" data-testid="language-selector">
      <div className="text-center mb-12">
        <Building2 className="h-16 w-16 text-foreground mb-6 mx-auto" data-testid="app-icon" />
        <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="app-name">
          Tibbiyot
        </h1>
        <p className="text-muted-foreground text-lg" data-testid="app-description">
          Medical Facilities Finder
        </p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold text-center mb-6" data-testid="choose-language">
          Choose Language
        </h2>
        
        <Button
          onClick={() => handleLanguageSelect('uz')}
          className="w-full bg-primary text-primary-foreground py-4 px-6 rounded-xl font-medium text-lg hover:bg-primary/90 transition-colors"
          data-testid="button-language-uz"
        >
          <span className="text-2xl mr-3">🇺🇿</span>
          O'zbek tili
        </Button>
        
        <Button
          onClick={() => handleLanguageSelect('ru')}
          variant="outline"
          className="w-full border-2 border-border py-4 px-6 rounded-xl font-medium text-lg hover:bg-muted transition-colors"
          data-testid="button-language-ru"
        >
          <span className="text-2xl mr-3">🇷🇺</span>
          Русский язык
        </Button>
        
        <Button
          onClick={() => handleLanguageSelect('en')}
          variant="outline"
          className="w-full border-2 border-border py-4 px-6 rounded-xl font-medium text-lg hover:bg-muted transition-colors"
          data-testid="button-language-en"
        >
          <span className="text-2xl mr-3">🇬🇧</span>
          English language
        </Button>
      </div>
    </div>
  );
}
