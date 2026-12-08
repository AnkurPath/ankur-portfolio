import React from "react";

export function CrestLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <clipPath id="ap-crest-clip">
          <path d="M60 32 H140 V120 C140 142 122 156 100 166 C78 156 60 142 60 120 Z" />
        </clipPath>
      </defs>
      <path
        d="M46 18 H154 V122 C154 152 130 170 100 182 C70 170 46 152 46 122 Z"
        fill="none"
        stroke="#f1f1ec"
        strokeWidth="9"
      />
      <g clipPath="url(#ap-crest-clip)">
        <rect x="64" y="36" width="32" height="8" fill="#fff500" />
        <rect x="104" y="36" width="32" height="8" fill="#f1f1ec" />
        <path
          d="M64 166 L80 54 H96 V166 H85 V128 H74 L69 166 Z M76 115 H85 V76 Z"
          fill="#f1f1ec"
        />
        <path
          d="M104 54 H128 C136 54 140 60 140 72 V94 C140 106 136 112 128 112 H116 V166 H104 Z M116 66 V100 H126 C128 100 129 98 129 94 V72 C129 68 128 66 126 66 Z"
          fill="#f1f1ec"
        />
      </g>
    </svg>
  );
}
