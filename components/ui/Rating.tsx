import { ratingColor, ratingBgColor } from "@/lib/utils";

export default function Rating({
  value,
  size = "md",
}: {
  value: number;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-base",
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border-2 font-bold ${sizeClasses[size]} ${ratingColor(value)} ${ratingBgColor(value)}`}
    >
      {value.toFixed(1)}
    </span>
  );
}
