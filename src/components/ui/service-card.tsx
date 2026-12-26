"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imageAspectClass?: string;
  imageBgClass?: string;
  badge?: string;
  badgePlacement?: "overlay" | "body";
  tags?: string[];
  actionLabel?: string;
  className?: string;
}

export function ServiceCard({
  href,
  onClick,
  title,
  description,
  image,
  imageAlt = "",
  imageFit = "cover",
  imageAspectClass = "aspect-[16/10]",
  imageBgClass = "bg-neutral-900",
  badge,
  badgePlacement = "overlay",
  tags = [],
  actionLabel = "Explore",
  className,
}: ServiceCardProps) {
  const isInternalRoute = href.startsWith("/");

  const cardInner = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {image && (
          <div
            className={cn(
              "relative w-full overflow-hidden border-b border-black/10",
              imageAspectClass,
              imageBgClass,
            )}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              loading="lazy"
              unoptimized={image.endsWith(".svg")}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                "transition-transform duration-500",
                imageFit === "contain"
                  ? "object-contain group-hover:scale-[1.02]"
                  : "object-cover group-hover:scale-[1.04]",
              )}
            />
            {badge && badgePlacement === "overlay" && (
              <span className="absolute left-3 top-3 rounded-md border border-white/25 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {badge}
              </span>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6">
          {badge && (!image || badgePlacement === "body") && (
            <span className="mb-2.5 inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
              {badge}
            </span>
          )}

          <h3 className="text-lg font-bold tracking-tight text-black transition-colors group-hover:text-[#ff6b00]">
            {title}
          </h3>

          {description && (
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-black/65 font-normal">
              {description}
            </p>
          )}

          {tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag, i) => (
                <li
                  key={`${tag}-${i}`}
                  className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-black/10 px-5 py-3.5 transition-colors group-hover:bg-neutral-50">
        <span className="text-xs font-semibold text-black/80 group-hover:text-black">
          {actionLabel}
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-black transition-colors duration-200 group-hover:bg-[#ff6b00] group-hover:text-white">
          <ArrowUpRight
            size={14}
            strokeWidth={2.5}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </div>
  );

  const rootClasses = cn(
    "group block h-full overflow-hidden rounded-xl border border-black/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff6b00]/50 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b00] focus-visible:ring-offset-2",
    className,
  );

  if (isInternalRoute) {
    return (
      <Link href={href} onClick={onClick} className={rootClasses}>
        {cardInner}
      </Link>
    );
  }

  return (
    <a href={href} onClick={onClick} className={rootClasses}>
      {cardInner}
    </a>
  );
}

export default ServiceCard;
