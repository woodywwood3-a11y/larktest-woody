import type { ChartConfig } from '@/types/dashboard';

export function aggregateData(
  rawData: any[],
  xField: string,
  yField: string,
  aggregation: ChartConfig['aggregation'] = 'sum'
): any[] {
  if (!rawData || rawData.length === 0) return [];

  const grouped = rawData.reduce((acc, item) => {
    const key = item[xField];
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item[yField]);
    return acc;
  }, {} as Record<string, number[]>);

  return Object.entries(grouped).map(([key, values]) => {
    let aggregatedValue: number;

    switch (aggregation) {
      case 'sum':
        aggregatedValue = (values as number[]).reduce((sum: number, val: number) => sum + val, 0);
        break;
      case 'avg':
        aggregatedValue = (values as number[]).reduce((sum: number, val: number) => sum + val, 0) / (values as number[]).length;
        break;
      case 'count':
        aggregatedValue = (values as number[]).length;
        break;
      case 'max':
        aggregatedValue = Math.max(...(values as number[]));
        break;
      case 'min':
        aggregatedValue = Math.min(...(values as number[]));
        break;
      default:
        aggregatedValue = (values as number[]).reduce((sum: number, val: number) => sum + val, 0);
    }

    return {
      [xField]: key,
      [yField]: Math.round(aggregatedValue * 100) / 100,
    };
  });
}
