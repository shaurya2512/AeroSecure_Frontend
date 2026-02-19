export interface MaintenanceRecord {
  maintenanceId: number;
  maintenanceStatus: string;
  maintenanceScheduleDate: string;
  aircraftId: string;
  issueArea: string;
  conditionalRemarks: string;
  engineerName: string;
}
