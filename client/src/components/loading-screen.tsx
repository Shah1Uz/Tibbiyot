import { useLanguage } from '@/hooks/use-language';
import { Building2 } from 'lucide-react';

export default function LoadingScreen() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 fade-in" data-testid="loading-screen">
      <div className="text-center">
        <div className="relative mb-6">
          <Building2 className="h-16 w-16 text-foreground animate-pulse mx-auto" data-testid="loading-icon" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-foreground rounded-full animate-ping"></div>
        </div>
        <h2 className="text-xl font-semibold text-foreground loading-dots" data-testid="loading-text">
          {t('loadingText')}
        </h2>
      </div>
    </div>
  );
}
