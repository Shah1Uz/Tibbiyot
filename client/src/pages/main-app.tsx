import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '@/hooks/use-language';
import { useGeolocation } from '@/hooks/use-geolocation';
import { FacilityWithDistance, Region } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Building2, Globe, Map, MapPin, AlertCircle } from 'lucide-react';
import FacilityCard from '@/components/facility-card';
import RegionSelector from '@/components/region-selector';
import LoadingScreen from '@/components/loading-screen';

interface MainAppProps {
  onLanguageSelectorRequested: () => void;
  userLocation?: { latitude: number; longitude: number } | null;
}

export default function MainApp({ onLanguageSelectorRequested, userLocation }: MainAppProps) {
  const { language, t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [showRegionSelector, setShowRegionSelector] = useState(false);
  const [currentLocationName, setCurrentLocationName] = useState<string>('');

  // Fetch regions
  const { data: regions = [] } = useQuery<Region[]>({
    queryKey: ['/api/regions'],
  });

  // Fetch facilities based on user location or selected region
  const { data: facilities = [], isLoading, error } = useQuery<FacilityWithDistance[]>({
    queryKey: selectedRegion 
      ? ['/api/facilities/region', selectedRegion]
      : ['/api/facilities/nearby'],
    queryFn: async () => {
      if (selectedRegion) {
        const response = await apiRequest('GET', `/api/facilities/region/${selectedRegion}`);
        return response.json();
      } else if (userLocation) {
        const response = await apiRequest('POST', '/api/facilities/nearby', userLocation);
        return response.json();
      }
      return [];
    },
    enabled: !!(selectedRegion || userLocation),
  });

  // Update current location name based on region or coordinates
  useEffect(() => {
    if (selectedRegion && regions.length > 0) {
      const region = regions.find(r => r.id === selectedRegion);
      if (region) {
        const regionName = language === 'uz' ? region.nameUz : 
                          language === 'ru' ? region.nameRu : region.nameEn;
        setCurrentLocationName(regionName);
      }
    } else if (userLocation) {
      // Default location name - could be enhanced with reverse geocoding
      const locationName = language === 'uz' ? 'Toshkent, O\'zbekiston' :
                           language === 'ru' ? 'Ташкент, Узбекистан' :
                           'Tashkent, Uzbekistan';
      setCurrentLocationName(locationName);
    }
  }, [selectedRegion, regions, language, userLocation]);

  const handleNavigate = (facility: FacilityWithDistance) => {
    const url = `https://maps.google.com/maps?daddr=${facility.latitude},${facility.longitude}`;
    window.open(url, '_blank');
  };

  const handleRegionSelect = (regionId: string) => {
    setSelectedRegion(regionId);
  };

  const handleCurrentLocationClick = () => {
    setSelectedRegion(null);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-[--medical-light] fade-in" data-testid="main-app">
      {/* Header */}
      <header className="bg-background shadow-sm border-b border-border p-4" data-testid="app-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-foreground" />
            <h1 className="text-xl font-bold text-foreground" data-testid="header-title">
              {t('appName')}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={onLanguageSelectorRequested}
              variant="ghost"
              size="sm"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              data-testid="button-language-selector"
            >
              <Globe className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button
              onClick={() => setShowRegionSelector(true)}
              variant="ghost"
              size="sm"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              data-testid="button-region-selector"
            >
              <Map className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </header>

      {/* Current Location */}
      <div className="bg-background p-4 border-b border-border" data-testid="current-location-bar">
        <Button
          onClick={handleCurrentLocationClick}
          variant="ghost"
          className="flex items-center gap-2 text-muted-foreground p-0 h-auto hover:text-foreground"
          data-testid="current-location-button"
        >
          <MapPin className="h-4 w-4" />
          <span className="text-sm" data-testid="current-location-text">
            {currentLocationName || t('currentLocation')}
          </span>
        </Button>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4">
          <Alert className="border-destructive/50 text-destructive dark:border-destructive" data-testid="error-alert">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error instanceof Error && error.message.includes('OUTSIDE_UZBEKISTAN') 
                ? t('outsideUzbekistan')
                : t('locationError')
              }
            </AlertDescription>
          </Alert>
        </div>
      )}

      {/* Search Results */}
      <div className="p-4" data-testid="facilities-container">
        <h2 className="text-lg font-semibold text-foreground mb-4" data-testid="facilities-title">
          {t('nearestFacilities')}
        </h2>
        
        {facilities.length === 0 && !isLoading && !error && (
          <div className="text-center py-8">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground" data-testid="no-facilities-message">
              {t('noFacilities')}
            </p>
          </div>
        )}

        <div className="space-y-3" data-testid="facilities-list">
          {facilities.map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              onNavigate={handleNavigate}
            />
          ))}
        </div>
      </div>

      {/* Region Selector */}
      <RegionSelector
        regions={regions}
        selectedRegion={selectedRegion}
        onSelectRegion={handleRegionSelect}
        open={showRegionSelector}
        onOpenChange={setShowRegionSelector}
      />
    </div>
  );
}
