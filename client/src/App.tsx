import { useState, useEffect } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from '@/hooks/use-language';
import { useGeolocation } from '@/hooks/use-geolocation';
import { useAuth } from '@/hooks/useAuth';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import LanguageSelector from '@/pages/language-selector';
import LocationPermission from '@/pages/location-permission';
import AuthPage from '@/pages/auth';
import MainApp from '@/pages/main-app';
import LoadingScreen from '@/components/loading-screen';
import { AlertCircle } from 'lucide-react';

type AppState = 'language-selection' | 'authentication' | 'location-permission' | 'loading' | 'main-app' | 'location-denied';

function AppContent() {
  const [appState, setAppState] = useState<AppState>('language-selection');
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const { coordinates, error: locationError, loading: locationLoading, getCurrentPosition } = useGeolocation();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  // Check if language was previously selected
  useEffect(() => {
    const savedLanguage = localStorage.getItem('tibbiyot-language');
    if (savedLanguage && !authLoading) {
      if (isAuthenticated) {
        setAppState('location-permission');
      } else {
        setAppState('authentication');
      }
    }
  }, [isAuthenticated, authLoading]);

  // Handle location coordinates update
  useEffect(() => {
    if (coordinates) {
      setUserLocation(coordinates);
      setAppState('main-app');
    }
  }, [coordinates]);

  // Handle location error
  useEffect(() => {
    if (locationError) {
      setAppState('location-denied');
    }
  }, [locationError]);

  const handleLanguageSelected = () => {
    if (!authLoading) {
      if (isAuthenticated) {
        setAppState('location-permission');
      } else {
        setAppState('authentication');
      }
    }
  };

  const handleAuthCompleted = () => {
    setAppState('location-permission');
  };

  const handleLocationRequested = () => {
    setAppState('loading');
    getCurrentPosition();
  };

  const handleLocationDenied = () => {
    setAppState('location-denied');
  };

  const handleContinueWithoutLocation = () => {
    setAppState('main-app');
  };

  const handleBackToLanguageSelector = () => {
    setAppState('language-selection');
  };

  const renderCurrentState = () => {
    switch (appState) {
      case 'language-selection':
        return <LanguageSelector onLanguageSelected={handleLanguageSelected} />;
      
      case 'authentication':
        return <AuthPage />;
      
      case 'location-permission':
        return (
          <LocationPermission 
            onLocationRequested={handleLocationRequested}
            onLocationDenied={handleLocationDenied}
          />
        );
      
      case 'loading':
        return <LoadingScreen />;
      
      case 'location-denied':
        return (
          <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6" data-testid="location-denied-screen">
            <div className="w-full max-w-md">
              <Alert className="border-amber-500/50 text-amber-700 dark:border-amber-500 dark:text-amber-300 mb-6" data-testid="location-denied-alert">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {locationError || "Without location access, we cannot show nearby medical facilities."}
                </AlertDescription>
              </Alert>
              
              <div className="space-y-3">
                <Button
                  onClick={handleLocationRequested}
                  className="w-full bg-primary text-primary-foreground"
                  data-testid="button-retry-location"
                >
                  Try Again
                </Button>
                <Button
                  onClick={handleContinueWithoutLocation}
                  variant="outline"
                  className="w-full"
                  data-testid="button-continue-without-location"
                >
                  Continue Without Location
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'main-app':
        return (
          <MainApp 
            onLanguageSelectorRequested={handleBackToLanguageSelector}
            userLocation={userLocation}
          />
        );
      
      default:
        return <LanguageSelector onLanguageSelected={handleLanguageSelected} />;
    }
  };

  return (
    <div className="min-h-screen" data-testid="app">
      {renderCurrentState()}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <AppContent />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
