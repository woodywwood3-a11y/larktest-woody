import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ChartConfig, DataSourceMeta } from '@/types/dashboard';

interface ChartBuilderProps {
  dataSources: DataSourceMeta[];
  onSave: (config: Omit<ChartConfig, 'id' | 'layout'>) => void;
  onCancel: () => void;
}

export default function ChartBuilder({ dataSources, onSave, onCancel }: ChartBuilderProps) {
  const [chartType, setChartType] = useState<ChartConfig['type']>('bar');
  const [title, setTitle] = useState('');
  const [dataSource, setDataSource] = useState('');
  const [xField, setXField] = useState('');
  const [yField, setYField] = useState('');
  const [aggregation, setAggregation] = useState<ChartConfig['aggregation']>('sum');

  const selectedSource = dataSources.find(ds => ds.id === dataSource);
  const stringFields = selectedSource?.fields.filter(f => f.type === 'string') ?? [];
  const numberFields = selectedSource?.fields.filter(f => f.type === 'number') ?? [];

  const handleSave = () => {
    if (!title || !dataSource || !xField || !yField) {
      alert('请填写完整的图表配置');
      return;
    }

    onSave({
      type: chartType,
      title,
      dataSource,
      xField,
      yField,
      aggregation,
    });
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3 pt-4 px-5">
        <CardTitle className="text-base font-medium">新建图表</CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">图表标题</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="请输入图表标题"
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">图表类型</label>
          <Select value={chartType} onValueChange={(v) => v && setChartType(v as ChartConfig['type'])}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bar">柱状图</SelectItem>
              <SelectItem value="line">折线图</SelectItem>
              <SelectItem value="area">面积图</SelectItem>
              <SelectItem value="pie">饼图</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">数据源</label>
          <Select value={dataSource} onValueChange={(v) => v && setDataSource(v)}>
            <SelectTrigger>
              <SelectValue placeholder="选择数据源" />
            </SelectTrigger>
            <SelectContent>
              {dataSources.map(ds => (
                <SelectItem key={ds.id} value={ds.id}>{ds.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {dataSource && (
          <>
            <div className="space-y-2">
              <label className="text-sm font-medium">维度字段 (X轴)</label>
              <Select value={xField} onValueChange={(v) => v && setXField(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="选择维度字段" />
                </SelectTrigger>
                <SelectContent>
                  {stringFields.map(field => (
                    <SelectItem key={field.key} value={field.key}>{field.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">度量字段 (Y轴)</label>
              <Select value={yField} onValueChange={(v) => v && setYField(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="选择度量字段" />
                </SelectTrigger>
                <SelectContent>
                  {numberFields.map(field => (
                    <SelectItem key={field.key} value={field.key}>{field.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">聚合方式</label>
              <Select value={aggregation} onValueChange={(v) => v && setAggregation(v as ChartConfig['aggregation'])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sum">求和</SelectItem>
                  <SelectItem value="avg">平均值</SelectItem>
                  <SelectItem value="count">计数</SelectItem>
                  <SelectItem value="max">最大值</SelectItem>
                  <SelectItem value="min">最小值</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} className="flex-1">保存</Button>
          <Button onClick={onCancel} variant="outline" className="flex-1">取消</Button>
        </div>
      </CardContent>
    </Card>
  );
}
