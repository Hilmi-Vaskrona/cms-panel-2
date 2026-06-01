interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function Card({ children, className = "", title }: CardProps) {
  return (
    <div className={`bg-white rounded-xl border border-border shadow-card transition-shadow duration-200 hover:shadow-md ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
}
