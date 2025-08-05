import { FacilityWithDistance } from '@shared/schema';
import { useLanguage } from '@/hooks/use-language';
import { formatDistance } from '@/lib/distance';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Building2, MapPin, Clock, Navigation } from 'lucide-react';

interface FacilityCardProps {
  facility: FacilityWithDistance;
  onNavigate: (facility: FacilityWithDistance) => void;
}

export default function FacilityCard({ facility, onNavigate }: FacilityCardProps) {
  const { language, t } = useLanguage();

  const getName = (facility: FacilityWithDistance) => {
    switch (language) {
      case 'uz': return facility.nameUz;
      case 'ru': return facility.nameRu;
      case 'en': return facility.nameEn;
      default: return facility.name;
    }
  };

  const getAddress = (facility: FacilityWithDistance) => {
    switch (language) {
      case 'uz': return facility.addressUz;
      case 'ru': return facility.addressRu;
      case 'en': return facility.addressEn;
      default: return facility.address;
    }
  };

  const getStatusText = (facility: FacilityWithDistance) => {
    if (facility.isOpen24Hours === 'true') {
      return t('open24Hours');
    }
    
    switch (facility.status) {
      case 'open': return t('openNow');
      case 'closed': return t('closed');
      default: return facility.openingHours || t('openNow');
    }
  };

  const getStatusColor = (facility: FacilityWithDistance) => {
    if (facility.status === 'closed') return 'text-red-600';
    if (facility.isOpen24Hours === 'true') return 'text-green-600';
    return 'text-green-600';
  };

  return (
    <Card className="shadow-sm border border-border bg-card" data-testid={`facility-card-${facility.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-card-foreground line-clamp-2" data-testid={`facility-name-${facility.id}`}>
                {getName(facility)}
              </h3>
            </div>
            
            <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
              <MapPin className="h-3 w-3" />
              <p className="line-clamp-1" data-testid={`facility-address-${facility.id}`}>
                {getAddress(facility)}
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-muted-foreground" data-testid={`facility-distance-${facility.id}`}>
                <MapPin className="h-3 w-3" />
                {formatDistance(facility.distance, language)}
              </span>
              <span className={`flex items-center gap-1 ${getStatusColor(facility)}`} data-testid={`facility-status-${facility.id}`}>
                <Clock className="h-3 w-3" />
                {getStatusText(facility)}
              </span>
            </div>
          </div>
          
          <Button
            onClick={() => onNavigate(facility)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 ml-3"
            data-testid={`navigate-button-${facility.id}`}
          >
            <Navigation className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
