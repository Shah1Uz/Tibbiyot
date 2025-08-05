import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

interface LocationPermissionProps {
  onLocationRequested: () => void;
  onLocationDenied: () => void;
}

export default function LocationPermission({ onLocationRequested, onLocationDenied }: LocationPermissionProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 fade-in" data-testid="location-permission-screen">
      <div className="text-center mb-8">
        <MapPin className="h-16 w-16 text-foreground mb-6 mx-auto" data-testid="location-icon" />
        <h2 className="text-2xl font-bold text-foreground mb-4" data-testid="location-title">
          {t('locationTitle')}
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-sm" data-testid="location-description">
          {t('locationDescription')}
        </p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <Button
          onClick={onLocationRequested}
          className="w-full bg-primary text-primary-foreground py-4 px-6 rounded-xl font-medium text-lg hover:bg-primary/90 transition-colors"
          data-testid="button-allow-location"
        >
          <MapPin className="mr-2 h-4 w-4" />
          {t('allowLocationBtn')}
        </Button>
        
        <Button
          onClick={onLocationDenied}
          variant="outline"
          className="w-full border-2 border-border py-4 px-6 rounded-xl font-medium text-lg hover:bg-muted transition-colors"
          data-testid="button-deny-location"
        >
          {t('denyLocationBtn')}
        </Button>
      </div>
    </div>
  );
}
