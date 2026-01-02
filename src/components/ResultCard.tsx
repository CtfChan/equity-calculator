interface ResultCardProps {
  label: string;
  value: string;
  note?: string;
  variant?: 'default' | 'green' | 'purple' | 'orange';
}

export function ResultCard({ label, value, note, variant = 'default' }: ResultCardProps) {
  return (
    <div className={`result-card ${variant}`}>
      <div className="result-label">{label}</div>
      <div className="result-value">{value}</div>
      {note && <div className="result-note">{note}</div>}
    </div>
  );
}
