import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { Link } from "wouter";

interface DashboardCardProps {
  title: string;
  value: string | number;
  label: string;
  icon: LucideIcon;
  trend?: string;
  href?: string;
  color?: "primary" | "accent" | "green" | "orange";
}

export function DashboardCard({ title, value, label, icon: Icon, trend, href, color = "primary" }: DashboardCardProps) {
  const colorClasses = {
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-accent-foreground",
    green: "bg-emerald-500 text-white",
    orange: "bg-orange-500 text-white",
  };

  const Content = (
    <div className="premium-card p-6 h-full flex flex-col justify-between cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-3xl font-display font-bold mt-2 text-foreground group-hover:text-primary transition-colors">
            {value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${colorClasses[color]} shadow-lg shadow-black/5 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">
          {trend && <span className="text-emerald-600 font-medium mr-1">{trend}</span>}
          {label}
        </p>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href} className="block h-full">{Content}</Link>;
  }
  
  return <div className="h-full">{Content}</div>;
}
