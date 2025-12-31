"use client";

import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  alt: string;
  className?: string;
  aspectRatio?: "square" | "video" | "portrait" | "wide";
  icon?: React.ReactNode;
  label?: string;
}

const aspectRatioClasses = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

export function PlaceholderImage({
  alt,
  className,
  aspectRatio = "video",
  icon,
  label,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden flex items-center justify-center",
        aspectRatioClasses[aspectRatio],
        className
      )}
      role="img"
      aria-label={alt}
    >
      <div className="text-center text-gray-400">
        {icon && <div className="mb-2">{icon}</div>}
        {label && <p className="text-sm font-medium">{label}</p>}
        {!icon && !label && (
          <svg
            className="w-12 h-12 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        )}
      </div>
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
