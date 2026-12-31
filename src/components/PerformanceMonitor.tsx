import { useEffect } from 'react';
import { onCLS, onLCP, onINP, onTTFB } from 'web-vitals';

export const PerformanceMonitor = () => {
  useEffect(() => {
    function sendToAnalytics(metric: any) {
      // TODO: Integrar con GA4 y Dashboard propio en próximas fases
      console.log('Performance Metric:', metric);
    }

    onCLS(sendToAnalytics);
    onLCP(sendToAnalytics);
    onINP(sendToAnalytics);
    onTTFB(sendToAnalytics);
  }, []);

  return null; // Componente de telemetría invisible
};
