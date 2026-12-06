import React from "react";

export interface SectionHeaderProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = "left",
  className = "",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`space-y-2.5 ${
        isCenter ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
      } ${className}`}
    >
      {badge && (
        <div className="editorial-eyebrow">
          {badge}
        </div>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827] leading-snug">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
