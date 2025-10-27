import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Location schema
export const locations = pgTable("locations", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  region: text("region").notNull(),
  status: text("status").notNull(),
  activeStaff: integer("active_staff").notNull(),
  scheduledStaff: integer("scheduled_staff").notNull(),
  laborCost: decimal("labor_cost", { precision: 10, scale: 2 }).notNull(),
  laborBudget: decimal("labor_budget", { precision: 10, scale: 2 }).notNull(),
  efficiency: decimal("efficiency", { precision: 5, scale: 2 }).notNull(),
  overtimeRisk: integer("overtime_risk").notNull(),
  breakCompliance: decimal("break_compliance", { precision: 5, scale: 2 }).notNull(),
  nextPayroll: decimal("next_payroll", { precision: 10, scale: 2 }).notNull(),
  manager: text("manager").notNull(),
});

export const insertLocationSchema = createInsertSchema(locations);
export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type Location = typeof locations.$inferSelect;

// Department schema
export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  locationId: varchar("location_id").notNull(),
  name: text("name").notNull(),
  activeStaff: integer("active_staff").notNull(),
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true });
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type Department = typeof departments.$inferSelect;

// Alert schema
export const alerts = pgTable("alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  locationId: varchar("location_id").notNull(),
  severity: text("severity").notNull(),
  employee: text("employee").notNull(),
  issue: text("issue").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertAlertSchema = createInsertSchema(alerts).omit({ id: true, timestamp: true });
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alerts.$inferSelect;

// Regional summary (computed data)
export interface RegionalSummary {
  region: string;
  locationCount: number;
  status: "optimal" | "warning" | "critical";
  laborCost: string;
  budgetPercent: number;
  staffCount: number;
  alerts: string;
}

// Enterprise summary (computed data)
export interface EnterpriseSummary {
  totalEmployees: number;
  totalLaborCost: string;
  locationsOptimal: number;
  locationsAttention: number;
  locationsOnline: number;
  totalLocations: number;
  uptime: string;
  overtimeWarnings: number;
  policyViolations: number;
  attendanceIssues: number;
  maintenanceAlerts: number;
}

// Top performer
export interface TopPerformer {
  id: string;
  name: string;
  score: number;
  rank: number;
}

// Analytics metrics
export interface AnalyticsMetrics {
  mostEfficientRegion: { name: string; efficiency: string };
  highestLaborInvestment: { name: string; amount: string };
  mostOvertimeRisk: { name: string; employees: number };
  bestCompliance: { name: string; percentage: string };
  fastestGrowing: { name: string; growth: string };
  trends: {
    laborInvestment: { change: string; projection: string };
    overtime: { change: string; note: string };
    staffUtilization: { current: string; target: string };
    policyViolations: { reduction: string };
    employeeSatisfaction: { increase: string };
  };
  insights: {
    recommendation: string;
    costOptimization: string;
    trainingOpportunity: string;
  };
}
