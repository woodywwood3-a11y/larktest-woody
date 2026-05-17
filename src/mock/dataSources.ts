import type { DataSourceMeta } from '@/types/dashboard';

export const dataSourcesMeta: DataSourceMeta[] = [
  {
    id: 'lines',
    name: '产线数据',
    fields: [
      { key: 'name', label: '产线名称', type: 'string' },
      { key: 'workshop', label: '车间', type: 'string' },
      { key: 'status', label: '状态', type: 'string' },
      { key: 'staffCount', label: '人员数量', type: 'number' },
    ],
  },
  {
    id: 'equipment',
    name: '设备数据',
    fields: [
      { key: 'name', label: '设备名称', type: 'string' },
      { key: 'lineName', label: '所属产线', type: 'string' },
      { key: 'type', label: '设备类型', type: 'string' },
      { key: 'status', label: '状态', type: 'string' },
      { key: 'availability', label: '可用率', type: 'number' },
      { key: 'performance', label: '性能率', type: 'number' },
      { key: 'quality', label: '质量率', type: 'number' },
      { key: 'oee', label: 'OEE', type: 'number' },
    ],
  },
  {
    id: 'quality',
    name: '质量数据',
    fields: [
      { key: 'lineName', label: '产线名称', type: 'string' },
      { key: 'defectType', label: '不良类型', type: 'string' },
      { key: 'status', label: '状态', type: 'string' },
      { key: 'defectCount', label: '不良数量', type: 'number' },
    ],
  },
  {
    id: 'orders',
    name: '工单数据',
    fields: [
      { key: 'productModel', label: '产品型号', type: 'string' },
      { key: 'customer', label: '客户', type: 'string' },
      { key: 'deliveryStatus', label: '交付状态', type: 'string' },
      { key: 'plannedQty', label: '计划数量', type: 'number' },
      { key: 'completedQty', label: '完成数量', type: 'number' },
    ],
  },
  {
    id: 'lineProduction',
    name: '产线产量',
    fields: [
      { key: 'lineName', label: '产线名称', type: 'string' },
      { key: 'shift', label: '班次', type: 'string' },
      { key: 'planned', label: '计划产量', type: 'number' },
      { key: 'actual', label: '实际产量', type: 'number' },
      { key: 'completionRate', label: '完成率', type: 'number' },
    ],
  },
];
