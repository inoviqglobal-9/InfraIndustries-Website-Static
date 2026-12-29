import { useState } from 'react';
import { companyConfig } from '../../config/company';

export default function BrandLogo({ compact = false, lightText = true }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex items-center gap-3">
      {!imgFailed ? (
        <img
          src="/images/logo/company-logo.jpeg"
          alt={`${companyConfig.name} logo`}
          onError={() => setImgFailed(true)}
          className="h-10 w-10 shrink-0 rounded-md object-contain"
        />
      ) : (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#F97316]/40 bg-[#132038]">
          <svg
            viewBox="0 0 40 40"
            className="h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 32V15L20 7L33 15V32"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M14 32V20L20 16L26 20V32"
              stroke="#F97316"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line
              x1="5"
              y1="32"
              x2="35"
              y2="32"
              stroke="#F97316"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-heading text-sm font-bold tracking-tight sm:text-[15px] ${
              lightText ? 'text-white' : 'text-[#0B1424]'
            }`}
          >
            {companyConfig.name}
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
            A company You Can Trust
          </span>
        </div>
      )}
    </div>
  );
}