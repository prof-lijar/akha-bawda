import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center mx-auto", className)}>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-warm-900">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-warm-500 text-lg mt-3 max-w-2xl",
            centered && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
