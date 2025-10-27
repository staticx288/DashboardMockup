import {
  type User,
  type InsertUser,
  type Location,
  type InsertLocation,
  type Department,
  type InsertDepartment,
  type Alert,
  type InsertAlert,
  type RegionalSummary,
  type EnterpriseSummary,
  type TopPerformer,
  type AnalyticsMetrics,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Location methods
  getAllLocations(): Promise<Location[]>;
  getLocation(id: string): Promise<Location | undefined>;
  getLocationsByRegion(region: string): Promise<Location[]>;
  createLocation(location: InsertLocation): Promise<Location>;

  // Department methods
  getDepartmentsByLocation(locationId: string): Promise<Department[]>;
  createDepartment(department: InsertDepartment): Promise<Department>;

  // Alert methods
  getAllAlerts(): Promise<Alert[]>;
  getAlertsByLocation(locationId: string): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;

  // Computed data methods
  getRegionalSummaries(): Promise<RegionalSummary[]>;
  getEnterpriseSummary(): Promise<EnterpriseSummary>;
  getTopPerformers(limit: number): Promise<TopPerformer[]>;
  getAnalyticsMetrics(): Promise<AnalyticsMetrics>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private locations: Map<string, Location>;
  private departments: Map<string, Department>;
  private alerts: Map<string, Alert>;

  constructor() {
    this.users = new Map();
    this.locations = new Map();
    this.departments = new Map();
    this.alerts = new Map();

    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Mock locations data for all 40 locations
    const regions = ["Northeast", "Southeast", "Midwest", "West Coast"];
    const locationNames = [
      "Pebble Beach", "Oakmont", "Riverside Club", "Pine Valley", "Forest Hills",
      "Augusta", "Desert Oaks", "Cypress Point", "Merion", "Mountain View",
      "Winged Foot", "Shinnecock", "Bethpage", "Torrey Pines", "Lakeside",
      "Shadow Creek", "TPC Sawgrass", "Kiawah Island", "Bandon Dunes", "Whistling Straits",
      "Chambers Bay", "Erin Hills", "Ocean Course", "Spyglass Hill", "Pinehurst",
      "Harbour Town", "Kapalua", "Pebble Creek", "Eagle Point", "Sandpiper",
      "Crystal Springs", "Silver Oak", "Willow Ridge", "Meadowbrook", "Fairway Greens",
      "Summit Ridge", "Valley View", "Highland Park", "Riverbend", "Sunset Hills",
    ];

    const managers = [
      "Sarah Johnson", "Mike Chen", "Emily Rodriguez", "David Park", "Lisa Thompson",
      "James Wilson", "Maria Garcia", "Robert Taylor", "Jennifer Martinez", "William Anderson",
      "Patricia Brown", "Michael Davis", "Linda Moore", "Richard Jackson", "Barbara White",
      "Joseph Harris", "Susan Martin", "Thomas Thompson", "Jessica Garcia", "Christopher Martinez",
    ];

    for (let i = 0; i < 40; i++) {
      const locationId = `CGC-${String(i + 1).padStart(3, "0")}`;
      const region = regions[i % 4];
      const isProblematic = i === 2 || i === 9; // CGC-003 and CGC-010
      const status = isProblematic ? "warning" : "optimal";
      
      const scheduledStaff = 25 + Math.floor(Math.random() * 20);
      const activeStaff = scheduledStaff - Math.floor(Math.random() * 5);
      const laborBudget = 5000 + Math.random() * 2000;
      const laborCost = laborBudget * (0.85 + Math.random() * 0.15);
      const efficiency = isProblematic ? 85 + Math.random() * 5 : 90 + Math.random() * 8;
      const overtimeRisk = isProblematic ? 3 + Math.floor(Math.random() * 3) : Math.floor(Math.random() * 2);

      const location: Location = {
        id: locationId,
        name: locationNames[i],
        region,
        status,
        activeStaff,
        scheduledStaff,
        laborCost: laborCost.toFixed(2),
        laborBudget: laborBudget.toFixed(2),
        efficiency: efficiency.toFixed(1),
        overtimeRisk,
        breakCompliance: (92 + Math.random() * 7).toFixed(1),
        nextPayroll: (15000 + Math.random() * 10000).toFixed(2),
        manager: managers[i % managers.length],
      };

      this.locations.set(locationId, location);

      // Add departments
      const deptCount = 3 + Math.floor(Math.random() * 2);
      const deptNames = ["Golf Operations", "Restaurant", "Pro Shop", "Maintenance", "Events"];
      for (let j = 0; j < deptCount; j++) {
        const dept: Department = {
          id: randomUUID(),
          locationId,
          name: deptNames[j],
          activeStaff: 4 + Math.floor(Math.random() * 15),
        };
        this.departments.set(dept.id, dept);
      }

      // Add alerts for problematic locations
      if (isProblematic) {
        const alertCount = 2 + Math.floor(Math.random() * 2);
        const employeeNames = [
          "Jessica Martinez", "David Park", "Lisa Thompson", "James Wilson", "Maria Garcia",
        ];
        const issues = [
          "missed mandatory break (kitchen)",
          "overtime projection 8.2hrs (kitchen)",
          "late return from break +15min (server)",
          "approaching overtime limit (maintenance)",
          "break compliance warning (pro shop)",
        ];
        const severities: ("critical" | "warning")[] = ["critical", "warning", "warning"];

        for (let k = 0; k < alertCount; k++) {
          const alert: Alert = {
            id: randomUUID(),
            locationId,
            severity: severities[k % severities.length],
            employee: employeeNames[k % employeeNames.length],
            issue: issues[k % issues.length],
            timestamp: new Date(),
          };
          this.alerts.set(alert.id, alert);
        }
      }
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Location methods
  async getAllLocations(): Promise<Location[]> {
    return Array.from(this.locations.values());
  }

  async getLocation(id: string): Promise<Location | undefined> {
    return this.locations.get(id);
  }

  async getLocationsByRegion(region: string): Promise<Location[]> {
    return Array.from(this.locations.values()).filter((loc) => loc.region === region);
  }

  async createLocation(location: InsertLocation): Promise<Location> {
    this.locations.set(location.id, location);
    return location;
  }

  // Department methods
  async getDepartmentsByLocation(locationId: string): Promise<Department[]> {
    return Array.from(this.departments.values()).filter(
      (dept) => dept.locationId === locationId,
    );
  }

  async createDepartment(department: InsertDepartment): Promise<Department> {
    const id = randomUUID();
    const dept: Department = { ...department, id };
    this.departments.set(id, dept);
    return dept;
  }

  // Alert methods
  async getAllAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values());
  }

  async getAlertsByLocation(locationId: string): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(
      (alert) => alert.locationId === locationId,
    );
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const id = randomUUID();
    const newAlert: Alert = { ...alert, id, timestamp: new Date() };
    this.alerts.set(id, newAlert);
    return newAlert;
  }

  // Computed data methods
  async getRegionalSummaries(): Promise<RegionalSummary[]> {
    const regions = ["Northeast", "Southeast", "Midwest", "West Coast"];
    const summaries: RegionalSummary[] = [];

    for (const region of regions) {
      const regionLocations = await this.getLocationsByRegion(region);
      const locationCount = regionLocations.length;
      
      const totalLabor = regionLocations.reduce(
        (sum, loc) => sum + parseFloat(loc.laborCost),
        0,
      );
      const totalBudget = regionLocations.reduce(
        (sum, loc) => sum + parseFloat(loc.laborBudget),
        0,
      );
      const staffCount = regionLocations.reduce(
        (sum, loc) => sum + loc.activeStaff,
        0,
      );

      const warningCount = regionLocations.filter((loc) => loc.status === "warning").length;
      const criticalCount = regionLocations.filter((loc) => loc.status === "critical").length;
      
      let status: "optimal" | "warning" | "critical" = "optimal";
      if (criticalCount > 0) status = "critical";
      else if (warningCount > 0) status = "warning";

      const budgetPercent = Math.round((totalLabor / totalBudget) * 100);

      const overtimeRisks = regionLocations.reduce((sum, loc) => sum + loc.overtimeRisk, 0);
      const alerts = overtimeRisks > 0 
        ? `${overtimeRisks} overtime risks`
        : "All systems nominal";

      summaries.push({
        region,
        locationCount,
        status,
        laborCost: `$${Math.round(totalLabor).toLocaleString()}`,
        budgetPercent,
        staffCount,
        alerts,
      });
    }

    return summaries;
  }

  async getEnterpriseSummary(): Promise<EnterpriseSummary> {
    const allLocations = await this.getAllLocations();
    const allAlerts = await this.getAllAlerts();

    const totalEmployees = allLocations.reduce((sum, loc) => sum + loc.activeStaff, 0);
    const totalLaborCost = allLocations.reduce(
      (sum, loc) => sum + parseFloat(loc.laborCost),
      0,
    );
    const locationsOptimal = allLocations.filter((loc) => loc.status === "optimal").length;
    const locationsAttention = allLocations.filter(
      (loc) => loc.status === "warning" || loc.status === "critical",
    ).length;

    const overtimeWarnings = allLocations.reduce((sum, loc) => sum + loc.overtimeRisk, 0);
    const policyViolations = allAlerts.filter((alert) => alert.severity === "critical").length;
    const attendanceIssues = allAlerts.filter(
      (alert) => alert.issue.includes("late") || alert.issue.includes("absence"),
    ).length;

    return {
      totalEmployees,
      totalLaborCost: `$${Math.round(totalLaborCost).toLocaleString()}`,
      locationsOptimal,
      locationsAttention,
      locationsOnline: allLocations.length,
      totalLocations: allLocations.length,
      uptime: "99.2%",
      overtimeWarnings,
      policyViolations,
      attendanceIssues: Math.max(2, attendanceIssues),
      maintenanceAlerts: 1,
    };
  }

  async getTopPerformers(limit: number = 5): Promise<TopPerformer[]> {
    const allLocations = await this.getAllLocations();
    
    const sorted = allLocations
      .map((loc) => ({
        id: loc.id,
        name: loc.name,
        score: parseFloat(loc.efficiency),
        rank: 0,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    sorted.forEach((performer, idx) => {
      performer.rank = idx + 1;
    });

    return sorted;
  }

  async getAnalyticsMetrics(): Promise<AnalyticsMetrics> {
    return {
      mostEfficientRegion: { name: "West Coast", efficiency: "94.7% avg efficiency" },
      highestLaborInvestment: { name: "Northeast", amount: "$54,200 daily" },
      mostOvertimeRisk: { name: "Southeast", employees: 23 },
      bestCompliance: { name: "Midwest", percentage: "98.7% policy adherence" },
      fastestGrowing: { name: "CGC-025 Mountain Resort", growth: "+12% efficiency month-over-month" },
      trends: {
        laborInvestment: { 
          change: "+4.1% vs last week", 
          projection: "$187K → $195K projected" 
        },
        overtime: { 
          change: "-12% vs last month", 
          note: "scheduling AI working" 
        },
        staffUtilization: { 
          current: "92.8%", 
          target: "enterprise target: 90-95%" 
        },
        policyViolations: { reduction: "73% reduction since PulseTime deployment" },
        employeeSatisfaction: { increase: "+18% (automated fair scheduling)" },
      },
      insights: {
        recommendation: "Transfer 3 staff from CGC-007 to CGC-003 (busy day prediction)",
        costOptimization: "Scheduling adjustments could save $12,400 this week",
        trainingOpportunity: "5 locations ready for cross-training programs",
      },
    };
  }
}

export const storage = new MemStorage();
