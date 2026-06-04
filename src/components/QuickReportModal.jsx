import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function QuickReportModal({ onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Revenue', 'Expenses', 'Profit'],
        datasets: [
          {
            data: [56, 24, 20],
            backgroundColor: ['#4F46E5', '#10B981', '#F59E0B'],
            borderWidth: 0
          }
        ]
      },
      options: {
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
    <div className="modal-overlay" data-testid="quick-report-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Quick Report</h2>
          <button className="link-button" onClick={onClose} aria-label="Close report">
            Close
          </button>
        </div>
        <p>This modal demonstrates component-level lazy loading with Chart.js.</p>
        <canvas ref={canvasRef} width="500" height="300" />
      </div>
    </div>
  );
}
