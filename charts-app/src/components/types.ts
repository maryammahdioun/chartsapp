export type chartType = {
  title: string;
  data: chartData[];
};

export type chartData = [number, number | null | (number | null)[]];
