import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function Analytics() {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = new Chart(chartRef.current, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Revenue',
            data: [320, 430, 530, 610, 760, 880],
            backgroundColor: '#4F46E5'
          },
          {
            label: 'Costs',
            data: [180, 210, 240, 290, 330, 380],
            backgroundColor: '#10B981'
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });

    return () => chart.destroy();
  }, []);

  return (
    <main data-testid="analytics-page" className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Performance charts and insights</h1>
        </div>
      </div>
      <div className="chart-card">
        <canvas ref={chartRef} />
      </div>
    </main>
  );
}
