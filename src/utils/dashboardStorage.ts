import type { DashboardConfig } from '@/types/dashboard';

const STORAGE_KEY = 'dashboard_config';
const MAX_CHARTS = 20;

export const dashboardStorage = {
  save(config: DashboardConfig): void {
    if (config.charts.length > MAX_CHARTS) {
      throw new Error(`看板最多支持 ${MAX_CHARTS} 个图表`);
    }
    try {
      const data = JSON.stringify(config);
      localStorage.setItem(STORAGE_KEY, data);
    } catch (error) {
      console.error('保存看板配置失败:', error);
      throw new Error('保存失败，可能超出存储限制');
    }
  },

  load(): DashboardConfig | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return null;
      return JSON.parse(data);
    } catch (error) {
      console.error('加载看板配置失败:', error);
      return null;
    }
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
