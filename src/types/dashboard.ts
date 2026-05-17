export interface ChartConfig {
  id: string;
  type: 'bar' | 'line' | 'pie' | 'area';
  title: string;
  dataSource: string;
  xField?: string;
  yField?: string;
  aggregation?: 'sum' | 'avg' | 'count' | 'max' | 'min';
  layout: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
}

export interface DashboardConfig {
  id: string;
  name: string;
  charts: ChartConfig[];
  createdAt: string;
  updatedAt: string;
}

export interface DataSourceMeta {
  id: string;
  name: string;
  fields: Array<{
    key: string;
    label: string;
    type: 'string' | 'number' | 'date';
  }>;
}
