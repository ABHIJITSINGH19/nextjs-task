import Image from "next/image";
import { tmdbImageUrl } from "@/lib/utils";

interface TMDBImageProps {
  path: string | null;
  size: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
}

export default function TMDBImage({
  path,
  size,
  alt,
  width,
  height,
  className,
  priority = false,
  fill = false,
}: TMDBImageProps) {
  const src = tmdbImageUrl(path, size);

  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-zinc-800 text-zinc-500 ${className || ""}`}
        style={fill ? undefined : { width, height }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
