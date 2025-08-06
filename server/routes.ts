import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertPhoneVerificationSchema } from "@shared/schema";

const coordinatesSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  region: z.string().optional()
});

// Haversine formula to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

// Check if coordinates are within Uzbekistan bounds
function isWithinUzbekistan(lat: number, lon: number): boolean {
  // Uzbekistan approximate bounds
  const minLat = 37.2;
  const maxLat = 45.6;
  const minLon = 56.0;
  const maxLon = 73.2;
  
  return lat >= minLat && lat <= maxLat && lon >= minLon && lon <= maxLon;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication
  await setupAuth(app);

  // Authentication routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });


  
  // Get all regions
  app.get('/api/regions', async (req, res) => {
    try {
      const regions = await storage.getRegions();
      res.json(regions);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch regions' });
    }
  });

  // Get facilities by user location
  app.post('/api/facilities/nearby', async (req, res) => {
    try {
      const { latitude, longitude, region } = coordinatesSchema.parse(req.body);
      
      // Check if user is within Uzbekistan
      if (!isWithinUzbekistan(latitude, longitude)) {
        return res.status(400).json({ 
          message: 'Location outside Uzbekistan',
          code: 'OUTSIDE_UZBEKISTAN'
        });
      }

      let facilities;
      if (region) {
        facilities = await storage.getMedicalFacilitiesByRegion(region);
      } else {
        facilities = await storage.getMedicalFacilities();
      }

      // Calculate distances and sort by distance
      const facilitiesWithDistance = facilities
        .map(facility => ({
          ...facility,
          distance: calculateDistance(latitude, longitude, facility.latitude, facility.longitude)
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 10); // Return only 10 nearest

      res.json(facilitiesWithDistance);
    } catch (error) {
      console.error('Error fetching nearby facilities:', error);
      res.status(500).json({ message: 'Failed to fetch nearby facilities' });
    }
  });

  // Get facilities by region
  app.get('/api/facilities/region/:regionId', async (req, res) => {
    try {
      const { regionId } = req.params;
      const facilities = await storage.getMedicalFacilitiesByRegion(regionId);
      
      // Add mock distances for region-based results
      const facilitiesWithDistance = facilities.map(facility => ({
        ...facility,
        distance: Math.round(Math.random() * 50 * 100) / 100 // Random distance for demo
      }));

      res.json(facilitiesWithDistance);
    } catch (error) {
      console.error('Error fetching facilities by region:', error);
      res.status(500).json({ message: 'Failed to fetch facilities' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
