export interface NewComplianceRecord {
  maintenanceId: number;
  maintenanceStatus: string;
  engineerName: string;
  maintenanceIssues: string;
  maintenanceCreated: Date;
  maintenanceCompleted: Date;
}
