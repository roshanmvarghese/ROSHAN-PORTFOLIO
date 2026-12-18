import React from "react";

export function BrandLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="brand-bg"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1B1B22" />
          <stop offset="100%" stopColor="#070709" />
        </linearGradient>
        <linearGradient
          id="brand-gold"
          x1="16"
          y1="14"
          x2="50"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="50%" stopColor="#E6CD8A" />
          <stop offset="100%" stopColor="#C59B27" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="18"
        fill="url(#brand-bg)"
        stroke="#E6CD8A"
        strokeOpacity="0.4"
        strokeWidth="2.2"
      />
      <path
        d="M21 47V17H34.5C40.2 17 44 20.4 44 25.6C44 29.7 41.5 32.8 37.3 33.8L45 47H38.5L31.5 34.6H26.6V47H21ZM26.6 29.8H33.8C36.8 29.8 38.4 28.2 38.4 25.7C38.4 23.2 36.8 21.7 33.8 21.7H26.6V29.8Z"
        fill="url(#brand-gold)"
      />
    </svg>
  );
}
