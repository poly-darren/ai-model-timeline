export interface LaunchData {
  date: string;
  day_of_week: string;
  model: string;
  company: string;
  description: string;
}

export interface LaunchNode extends LaunchData {
  id: string; // generated unique ID
  daysSinceLast?: number; // Calculated gap
}
