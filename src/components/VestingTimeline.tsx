import type { VestingPeriod } from '../types';
import { formatNumber, formatCurrency } from '../utils';

interface VestingTimelineProps {
  vestingSchedule: VestingPeriod[];
  totalShares: number;
}

const COLORS = ['#3fb950', '#58a6ff', '#a371f7', '#d29922', '#3fb950', '#58a6ff', '#a371f7', '#d29922'];

export function VestingTimeline({ vestingSchedule, totalShares }: VestingTimelineProps) {
  return (
    <section className="timeline-section">
      <div className="card">
        <h2 className="card-title">
          <span className="icon">📅</span>
          Vesting Timeline
        </h2>

        <div className="visual-timeline">
          <div className="timeline-bar">
            {vestingSchedule.map((period, index) => {
              const width = (period.sharesVested / totalShares) * 100;
              return (
                <div
                  key={index}
                  className="timeline-segment"
                  style={{
                    width: `${width}%`,
                    backgroundColor: COLORS[index % COLORS.length],
                    minWidth: width > 0 ? '20px' : '0',
                  }}
                  title={`Month ${period.month}: ${formatNumber(period.sharesVested)} shares`}
                >
                  {width > 8 && (period.isCliff ? 'Cliff' : `Y${period.year}`)}
                </div>
              );
            })}
          </div>
          <div className="timeline-legend">
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#3fb950' }}></div>
              <span>Cliff / Year 1</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#58a6ff' }}></div>
              <span>Year 2</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#a371f7' }}></div>
              <span>Year 3</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#d29922' }}></div>
              <span>Year 4</span>
            </div>
          </div>
        </div>

        <div className="table-wrapper" style={{ marginTop: '1.5rem' }}>
          <table className="timeline-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Shares Vested</th>
                <th>Cumulative Shares</th>
                <th>Value Unlocked</th>
                <th>Cumulative Value</th>
                <th>% Vested</th>
              </tr>
            </thead>
            <tbody>
              {vestingSchedule.map((period, index) => (
                <tr key={index} className={period.isCliff ? 'cliff-row' : ''}>
                  <td>
                    Month {period.month}
                    {period.isCliff && <span className="badge">Cliff</span>}
                  </td>
                  <td>{formatNumber(period.sharesVested)}</td>
                  <td>{formatNumber(period.cumulativeShares)}</td>
                  <td>{formatCurrency(period.value)}</td>
                  <td>{formatCurrency(period.cumulativeValue)}</td>
                  <td>
                    {period.percentVested.toFixed(1)}%
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${period.percentVested}%` }}></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
