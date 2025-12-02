export interface IChartPoint {
  day: string;
  working: number;
  saving: number;
}

export interface IFloorStats {
  temp: string;
  totalEnergy: string;
  defected: string;
  total: string;
  on: string;
  off: string;
  chart: IChartPoint[];
}

export interface ILocation {
  name: string;
  floors: string[];
  stats: Record<string, IFloorStats>; // keyed by floor name
}
