import { Region } from '@shared/schema';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { MapPin, X } from 'lucide-react';

interface RegionSelectorProps {
  regions: Region[];
  selectedRegion: string | null;
  onSelectRegion: (regionId: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function RegionSelector({ 
  regions, 
  selectedRegion, 
  onSelectRegion, 
  open, 
  onOpenChange 
}: RegionSelectorProps) {
  const { language, t } = useLanguage();

  const getRegionName = (region: Region) => {
    switch (language) {
      case 'uz': return region.nameUz;
      case 'ru': return region.nameRu;
      case 'en': return region.nameEn;
      default: return region.nameUz;
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[80vh] bg-background" data-testid="region-selector-sheet">
        <SheetHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-semibold text-foreground" data-testid="region-selector-title">
              {t('selectRegion')}
            </SheetTitle>
          </div>
        </SheetHeader>
        
        <div className="mt-4 overflow-y-auto max-h-96">
          <div className="grid grid-cols-1 gap-2">
            {regions.map((region) => (
              <Button
                key={region.id}
                onClick={() => {
                  onSelectRegion(region.id);
                  onOpenChange(false);
                }}
                variant="ghost"
                className="justify-start p-3 h-auto text-left hover:bg-muted"
                data-testid={`region-button-${region.id}`}
              >
                <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                {getRegionName(region)}
              </Button>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
