import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import ChartCard from '@/components/ChartCard';
import ChartBuilder from '@/components/ChartBuilder';
import { dashboardStorage } from '@/utils/dashboardStorage';
import { aggregateData } from '@/utils/dataAggregator';
import { dataSourcesMeta } from '@/mock/dataSources';
import type { ChartConfig, DashboardConfig } from '@/types/dashboard';
import { getLines, getEquipment, getQualityRecords, getOrders, getLineProduction } from '@/api';
import { useRequest } from '@/hooks/useRequest';
import { GridLayout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export default function DashboardEdit() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);
  const [dashboardConfig, setDashboardConfig] = useState<DashboardConfig | null>(null);

  const { data: lines } = useRequest(getLines);
  const { data: equipment } = useRequest(getEquipment);
  const { data: qualityRecords } = useRequest(getQualityRecords);
  const { data: orders } = useRequest(getOrders);
  const { data: lineProduction } = useRequest(getLineProduction);

  const dataSourceMap = useMemo(() => ({
    lines: lines ?? [],
    equipment: equipment ?? [],
    quality: qualityRecords ?? [],
    orders: orders ?? [],
    lineProduction: lineProduction ?? [],
  }), [lines, equipment, qualityRecords, orders, lineProduction]);

  useEffect(() => {
    const saved = dashboardStorage.load();
    if (saved) {
      setDashboardConfig(saved);
    } else {
      setDashboardConfig({
        id: 'default',
        name: '我的看板',
        charts: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  }, []);

  const handleSaveChart = (config: Omit<ChartConfig, 'id' | 'layout'>) => {
    if (!dashboardConfig) return;

    if (dashboardConfig.charts.length >= 20) {
      alert('看板最多支持 20 个图表');
      return;
    }

    const newChart: ChartConfig = {
      ...config,
      id: `chart_${Date.now()}`,
      layout: {
        x: (dashboardConfig.charts.length * 2) % 12,
        y: Infinity,
        w: 6,
        h: 4,
      },
    };

    const updated: DashboardConfig = {
      ...dashboardConfig,
      charts: [...dashboardConfig.charts, newChart],
      updatedAt: new Date().toISOString(),
    };

    setDashboardConfig(updated);
    dashboardStorage.save(updated);
    setShowBuilder(false);
  };

  const handleRemoveChart = (chartId: string) => {
    if (!dashboardConfig) return;

    const updated: DashboardConfig = {
      ...dashboardConfig,
      charts: dashboardConfig.charts.filter(c => c.id !== chartId),
      updatedAt: new Date().toISOString(),
    };

    setDashboardConfig(updated);
    dashboardStorage.save(updated);
  };

  const handleLayoutChange = (layout: any) => {
    if (!dashboardConfig || !isEditMode) return;

    const updated: DashboardConfig = {
      ...dashboardConfig,
      charts: dashboardConfig.charts.map(chart => {
        const layoutItem = layout.find((l: any) => l.i === chart.id);
        if (layoutItem) {
          return {
            ...chart,
            layout: {
              x: layoutItem.x,
              y: layoutItem.y,
              w: layoutItem.w,
              h: layoutItem.h,
            },
          };
        }
        return chart;
      }),
      updatedAt: new Date().toISOString(),
    };

    setDashboardConfig(updated);
    dashboardStorage.save(updated);
  };

  const getChartData = (chart: ChartConfig) => {
    const rawData = dataSourceMap[chart.dataSource as keyof typeof dataSourceMap];
    if (!rawData || !chart.xField || !chart.yField) return [];
    return aggregateData(rawData, chart.xField, chart.yField, chart.aggregation);
  };

  if (!dashboardConfig) {
    return <div className="p-6">加载中...</div>;
  }

  const layout: LayoutItem[] = dashboardConfig.charts.map(chart => ({
    i: chart.id,
    x: chart.layout.x,
    y: chart.layout.y,
    w: chart.layout.w,
    h: chart.layout.h,
  }));

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">看板编辑</h1>
        <div className="flex gap-2">
          {isEditMode && (
            <Button onClick={() => setShowBuilder(true)} variant="outline">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              添加图表
            </Button>
          )}
          <Button onClick={() => setIsEditMode(!isEditMode)}>
            {isEditMode ? '预览模式' : '编辑模式'}
          </Button>
        </div>
      </div>

      {showBuilder && (
        <ChartBuilder
          dataSources={dataSourcesMeta}
          onSave={handleSaveChart}
          onCancel={() => setShowBuilder(false)}
        />
      )}

      {dashboardConfig.charts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 text-center">
          <svg className="w-16 h-16 text-muted-foreground mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="text-muted-foreground mb-4">暂无图表，点击"编辑模式"开始创建</p>
        </div>
      ) : (
        <GridLayout
          className="layout"
          layout={layout}
          width={1200}
          gridConfig={{ cols: 12, rowHeight: 80 }}
          onLayoutChange={handleLayoutChange}
        >
          {dashboardConfig.charts.map(chart => (
            <div key={chart.id} className="relative">
              {isEditMode && (
                <div className="drag-handle absolute top-2 left-2 z-10 cursor-move p-1 bg-white rounded shadow-sm">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                  </svg>
                </div>
              )}
              <ChartCard
                config={chart}
                data={getChartData(chart)}
                onRemove={isEditMode ? () => handleRemoveChart(chart.id) : undefined}
              />
            </div>
          ))}
        </GridLayout>
      )}
    </div>
  );
}
