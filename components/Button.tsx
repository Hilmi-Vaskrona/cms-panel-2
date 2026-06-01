interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]";

  const variants = {
    primary:
      "bg-primary text-white shadow-sm hover:shadow-md hover:bg-primary-dark hover:-translate-y-0.5 focus:ring-primary/50",
    secondary:
      "bg-white text-text-primary border border-border hover:bg-surface-hover hover:border-text-muted focus:ring-border shadow-sm",
    danger:
      "bg-danger text-white shadow-sm hover:shadow-md hover:bg-danger-dark hover:-translate-y-0.5 focus:ring-danger/50",
    ghost:
      "text-text-secondary hover:bg-surface-hover hover:text-text-primary focus:ring-border",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-2.5 text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
