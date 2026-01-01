
export enum DayType {
  NORMAL = 'NORMAL',
  WEEKEND_SAT = 'WEEKEND_SAT',
  WEEKEND_SUN = 'WEEKEND_SUN',
  HOLIDAY_RED = 'HOLIDAY_RED', // Feestdag
  REST_DAY_BLUE = 'REST_DAY_BLUE', // Rustdag
  CONSTRUCTION_PURPLE = 'CONSTRUCTION_PURPLE', // Bouwverlof
  REPLACEMENT_YELLOW = 'REPLACEMENT_YELLOW', // Vervanging feestdag
}

export enum Language {
  PL = 'pl',
  EN = 'en',
  NL = 'nl',
  FR = 'fr',
  DE = 'de'
}

export interface DayInfo {
  day: number;
  type: DayType;
  month: number;
}

export interface MonthData {
  name: string;
  days: DayInfo[];
  weeks: (DayInfo | null)[][];
}
