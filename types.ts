export interface Appliance {
  id: string;
  name: string;
  watts: number;
  quantity: number;
  hours: number;
}

export interface LocationData {
  country: string;
  city: string;
  peakSunHours: number;
  loading: boolean;
}

export interface SystemConfig {
  panelWattage: number;
  batteryVoltage: number; // 12, 24, 48
  autonomyDays: number;
}

export interface CalculationResults {
  totalDailyWh: number;
  requiredSystemSizeW: number;
  numberOfPanels: number;
  batteryCapacityAh: number;
  inverterSizeW: number;
}

export enum PanelType {
    MONOCRYSTALLINE = 'Monocrystalline',
    POLYCRYSTALLINE = 'Polycrystalline'
}