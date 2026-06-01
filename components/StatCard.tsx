import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: "up" | "down";
  trendValue?: string;
}

export default function StatCard({ label, value, icon, trend, trendValue }: StatCardProps) {
  return (
    <div className="group bg-white rounded-xl border border-border shadow-card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-text-secondary">{label}</span>
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform duration-200">
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-text-primary tracking-tight">{value}</span>
        {trend && trendValue && (
          <span
            className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
              trend === "up" ? "bg-secondary-lighter text-secondary-darker" : "bg-danger-lighter text-danger-dark"
            }`}
          >
            {trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
