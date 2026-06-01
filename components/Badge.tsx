interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default: "bg-slate-100 text-slate-600",
    success: "bg-secondary-lighter text-secondary-darker border border-secondary/20",
    warning: "bg-warning-lighter text-warning-dark border border-warning/20",
    danger: "bg-danger-lighter text-danger-dark border border-danger/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {variant !== "default" && (
        <span className={`w-1.5 h-1.5 rounded-full ${
          variant === "success" ? "bg-secondary" :
          variant === "warning" ? "bg-warning" :
          "bg-danger"
        }`} />
      )}
      {children}
    </span>
  );
}
