import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard API routes
  
  // Get enterprise summary
  app.get("/api/enterprise/summary", async (req, res) => {
    try {
      const summary = await storage.getEnterpriseSummary();
      res.json(summary);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch enterprise summary" });
    }
  });

  // Get regional summaries
  app.get("/api/regions/summaries", async (req, res) => {
    try {
      const summaries = await storage.getRegionalSummaries();
      res.json(summaries);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch regional summaries" });
    }
  });

  // Get all locations
  app.get("/api/locations", async (req, res) => {
    try {
      const locations = await storage.getAllLocations();
      res.json(locations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch locations" });
    }
  });

  // Get location by ID
  app.get("/api/locations/:id", async (req, res) => {
    try {
      const location = await storage.getLocation(req.params.id);
      if (!location) {
        return res.status(404).json({ error: "Location not found" });
      }
      res.json(location);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch location" });
    }
  });

  // Get departments for a location
  app.get("/api/locations/:id/departments", async (req, res) => {
    try {
      const departments = await storage.getDepartmentsByLocation(req.params.id);
      res.json(departments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch departments" });
    }
  });

  // Get alerts for a location
  app.get("/api/locations/:id/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAlertsByLocation(req.params.id);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  // Get all alerts
  app.get("/api/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAllAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  // Get priority alerts (critical and warning locations)
  app.get("/api/alerts/priority", async (req, res) => {
    try {
      const locations = await storage.getAllLocations();
      const priorityLocations = locations.filter(
        (loc) => loc.status === "warning" || loc.status === "critical"
      );

      const priorityAlerts = await Promise.all(
        priorityLocations.map(async (loc) => {
          const alerts = await storage.getAlertsByLocation(loc.id);
          return {
            id: loc.id,
            locationId: loc.id,
            locationName: loc.name,
            severity: loc.status as "critical" | "warning",
            issues: alerts.map((alert) => alert.issue),
            manager: loc.manager,
          };
        })
      );

      res.json(priorityAlerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch priority alerts" });
    }
  });

  // Get top performers
  app.get("/api/analytics/top-performers", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 5;
      const performers = await storage.getTopPerformers(limit);
      res.json(performers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch top performers" });
    }
  });

  // Get analytics metrics
  app.get("/api/analytics/metrics", async (req, res) => {
    try {
      const metrics = await storage.getAnalyticsMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics metrics" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
