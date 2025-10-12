interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'info';
  onClick?: () => void;
}

export default function DashboardCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color = 'primary',
  onClick 
}: DashboardCardProps) {
  const colorClasses = {
    primary: 'bg-primary text-white',
    success: 'bg-success text-white',
    warning: 'bg-warning text-white',
    info: 'bg-info text-white',
  };

  const cardClasses = onClick 
    ? 'cursor-pointer hover:shadow-mentora-lg transition-shadow duration-200' 
    : '';

  return (
    <div 
      className={`bg-white rounded-2xl shadow-mentora p-6 ${cardClasses}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
} 