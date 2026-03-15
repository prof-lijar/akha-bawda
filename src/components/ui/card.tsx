import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  children?: React.ReactNode;
  hover?: boolean;
}

export function Card({ className, children, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl shadow-sm overflow-hidden",
        hover && "hover:shadow-md transition-shadow duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
