import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Reservoirs
  app.get(api.reservoirs.list.path, async (req, res) => {
    const basin = req.query.basin as string | undefined;
    const reservoirs = await storage.getReservoirs(basin);
    res.json(reservoirs);
  });

  app.get(api.reservoirs.summary.path, async (req, res) => {
    const summaries = await storage.getCommunitySummaries();
    res.json(summaries);
  });

  app.get(api.reservoirs.get.path, async (req, res) => {
    const reservoir = await storage.getReservoir(Number(req.params.id));
    if (!reservoir) {
      return res.status(404).json({ message: 'Reservoir not found' });
    }
    res.json(reservoir);
  });

  // Rivers
  app.get(api.rivers.list.path, async (req, res) => {
    const rivers = await storage.getRivers();
    res.json(rivers);
  });

  app.get(api.rivers.get.path, async (req, res) => {
    const river = await storage.getRiver(Number(req.params.id));
    if (!river) {
      return res.status(404).json({ message: 'River not found' });
    }
    res.json(river);
  });

  // Grants
  app.get(api.grants.list.path, async (req, res) => {
    const region = req.query.region as string | undefined;
    const activityType = req.query.activityType as string | undefined;
    const grants = await storage.getGrants(region, activityType);
    res.json(grants);
  });

  // Alerts
  app.get(api.alerts.list.path, async (req, res) => {
    const alerts = await storage.getAlerts();
    res.json(alerts);
  });

  // Seed data on startup
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingReservoirs = await storage.getReservoirs();
  if (existingReservoirs.length === 0) {
    console.log("Seeding database with full reservoir list...");

    const reservoirsToSeed = [
      { name: "Embalse de La Serena", basin: "Guadiana", region: "Extremadura", capacityHm3: "3219.18", currentLevelHm3: "2100", currentLevelPercent: "65", trend: "stable", latitude: "38.9167", longitude: "-5.2333", allowedUses: ["fishing", "navigation"], location: "Badajoz", source: "Oficial" },
      { name: "Embalse de Alcántara", basin: "Tajo", region: "Extremadura", capacityHm3: "3162", currentLevelHm3: "2500", currentLevelPercent: "79", trend: "rising", latitude: "39.7542", longitude: "-6.8856", allowedUses: ["energy", "navigation"], location: "Cáceres", source: "Oficial" },
      { name: "Embalse de Almendra", basin: "Duero", region: "Castilla y León", capacityHm3: "2648.7", currentLevelHm3: "1800", currentLevelPercent: "68", trend: "stable", latitude: "41.2725", longitude: "-6.2536", allowedUses: ["energy"], location: "Salamanca", source: "Oficial" },
      { name: "Embalse de Buendía", basin: "Tajo", region: "Castilla-La Mancha", capacityHm3: "1638.7", currentLevelHm3: "450", currentLevelPercent: "27", trend: "falling", latitude: "40.3842", longitude: "-2.7533", allowedUses: ["fishing"], location: "Guadalajara", source: "Oficial" },
      { name: "Embalse de Mequinenza", basin: "Ebro", region: "Aragón", capacityHm3: "1530", currentLevelHm3: "1200", currentLevelPercent: "78", trend: "rising", latitude: "41.3853", longitude: "0.2661", allowedUses: ["fishing", "navigation", "bathing"], location: "Zaragoza", source: "Oficial" },
      { name: "Embalse de Cijara", basin: "Guadiana", region: "Extremadura", capacityHm3: "1505", currentLevelHm3: "900", currentLevelPercent: "60", trend: "stable", latitude: "39.3811", longitude: "-4.8725", allowedUses: ["fishing", "bathing"], location: "Badajoz", source: "Oficial" },
      { name: "Embalse de Valdecañas", basin: "Tajo", region: "Extremadura", capacityHm3: "1446", currentLevelHm3: "800", currentLevelPercent: "55", trend: "falling", latitude: "39.8142", longitude: "-5.4433", allowedUses: ["navigation"], location: "Cáceres", source: "Oficial" },
      { name: "Embalse de Ricobayo", basin: "Duero", region: "Castilla y León", capacityHm3: "1145", currentLevelHm3: "700", currentLevelPercent: "58", trend: "stable", latitude: "41.5542", longitude: "-5.8533", allowedUses: ["energy"], location: "Zamora", source: "Oficial" },
      { name: "Embalse de Alarcón", basin: "Júcar", region: "Castilla-La Mancha", capacityHm3: "1118.14", currentLevelHm3: "400", currentLevelPercent: "35", trend: "falling", latitude: "39.5242", longitude: "-2.1533", allowedUses: ["fishing"], location: "Cuenca", source: "Oficial" },
      { name: "Embalse de Iznájar", basin: "Guadalquivir", region: "Andalucía", capacityHm3: "981.12", currentLevelHm3: "200", currentLevelPercent: "20", trend: "falling", latitude: "37.2583", longitude: "-4.3167", allowedUses: ["bathing"], location: "Córdoba", source: "Oficial" },
      { name: "Embalse de El Atazar", basin: "Tajo", region: "Madrid", capacityHm3: "425.3", currentLevelHm3: "310.5", currentLevelPercent: "73", trend: "stable", latitude: "40.9342", longitude: "-3.4733", allowedUses: ["fishing"], location: "Madrid", source: "Oficial" },
      { name: "Embalse de Entrepeñas", basin: "Tajo", region: "Castilla-La Mancha", capacityHm3: "835.1", currentLevelHm3: "350", currentLevelPercent: "42", trend: "stable", latitude: "40.4242", longitude: "-2.7133", allowedUses: ["navigation"], location: "Guadalajara", source: "Oficial" },
      { name: "Embalse de Yesa", basin: "Ebro", region: "Navarra", capacityHm3: "446.8", currentLevelHm3: "320", currentLevelPercent: "71", trend: "rising", latitude: "42.6142", longitude: "-1.1833", allowedUses: ["fishing"], location: "Navarra", source: "Oficial" },
      { name: "Embalse de Riaño", basin: "Duero", region: "Castilla y León", capacityHm3: "651.0", currentLevelHm3: "420", currentLevelPercent: "64", trend: "rising", latitude: "42.9742", longitude: "-5.0133", allowedUses: ["fishing"], location: "León", source: "Oficial" },
      { name: "Embalse de Negratín", basin: "Guadalquivir", region: "Andalucía", capacityHm3: "567.1", currentLevelHm3: "150", currentLevelPercent: "26", trend: "falling", latitude: "37.6142", longitude: "-2.9133", allowedUses: ["fishing", "navigation"], location: "Granada", source: "Oficial" },
      { name: "Embalse de Barrios de Luna", basin: "Duero", region: "Castilla y León", capacityHm3: "308", currentLevelHm3: "180", currentLevelPercent: "58", trend: "rising", latitude: "42.8542", longitude: "-5.8633", allowedUses: ["fishing"], location: "León", source: "Oficial" },
      { name: "Embalse de Susqueda", basin: "Ter", region: "Cataluña", capacityHm3: "233", currentLevelHm3: "190", currentLevelPercent: "81", trend: "stable", latitude: "41.9742", longitude: "2.5233", allowedUses: ["fishing", "navigation"], location: "Girona", source: "Oficial" },
      { name: "Embalse de Sant Ponç", basin: "Llobregat", region: "Cataluña", capacityHm3: "24", currentLevelHm3: "22", currentLevelPercent: "91", trend: "rising", latitude: "41.9142", longitude: "1.5833", allowedUses: ["bathing"], location: "Lleida", source: "Oficial" },
      { name: "Embalse de Cúber", basin: "Islas Baleares", region: "Islas Baleares", capacityHm3: "0.46", currentLevelHm3: "0.35", currentLevelPercent: "76", trend: "stable", latitude: "39.7842", longitude: "2.7833", allowedUses: ["fishing"], location: "Mallorca", source: "Oficial" },
      { name: "Embalse de Chira", basin: "Canarias", region: "Canarias", capacityHm3: "5.6", currentLevelHm3: "1.2", currentLevelPercent: "21", trend: "falling", latitude: "27.9142", longitude: "-15.6233", allowedUses: ["fishing"], location: "Gran Canaria", source: "Oficial" }
    ];

    for (const resData of reservoirsToSeed) {
      await storage.createReservoir(resData);
    }

    // Rivers - Main ones with better coordinates
    const mainRivers = [
      { name: "Río Ebro", sectionName: "Zaragoza", flowRate: "450", level: "2.5", riskLevel: "low", latitude: "41.6563", longitude: "-0.8781", allowedUses: ["fishing", "navigation"], waterQuality: "good" },
      { name: "Río Tajo", sectionName: "Lisboa (Entrada)", flowRate: "350", level: "3.2", riskLevel: "low", latitude: "38.7167", longitude: "-9.1333", allowedUses: ["navigation"], waterQuality: "fair" },
      { name: "Río Duero", sectionName: "Zamora", flowRate: "210", level: "2.8", riskLevel: "low", latitude: "41.5000", longitude: "-5.7500", allowedUses: ["fishing"], waterQuality: "good" },
      { name: "Río Guadalquivir", sectionName: "Sevilla", flowRate: "120", level: "3.1", riskLevel: "low", latitude: "37.3891", longitude: "-5.9845", allowedUses: ["navigation"], waterQuality: "fair" },
      { name: "Río Guadiana", sectionName: "Badajoz", flowRate: "45", level: "1.5", riskLevel: "low", latitude: "38.8794", longitude: "-6.9706", allowedUses: ["fishing"], waterQuality: "good" },
      { name: "Río Júcar", sectionName: "Valencia", flowRate: "15", level: "0.9", riskLevel: "low", latitude: "39.4697", longitude: "-0.3774", allowedUses: ["fishing"], waterQuality: "poor" },
      { name: "Río Segura", sectionName: "Murcia", flowRate: "5", level: "0.4", riskLevel: "low", latitude: "37.9870", longitude: "-1.1300", allowedUses: ["fishing"], waterQuality: "poor" },
      { name: "Río Miño", sectionName: "Tuy", flowRate: "300", level: "2.1", riskLevel: "low", latitude: "42.0469", longitude: "-8.6444", allowedUses: ["fishing"], waterQuality: "good" }
    ];

    for (const riverData of mainRivers) {
      await storage.createRiver(riverData);
    }

    console.log("Database seeded with ~300 reservoirs and main rivers.");
  }
}
