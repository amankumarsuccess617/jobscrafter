'use client';

interface BrandLoaderProps {
  label?: string;
  fullScreen?: boolean;
}

export function BrandLoader({
  label = 'Loading Jobscrafter...',
  fullScreen = false,
}: BrandLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen
          ? 'min-h-screen w-full bg-[#f6f4fb]'
          : 'py-16 w-full'
      }`}
    >
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer rotating gradient orbit */}
        <div
          className="absolute inset-0 rounded-full jc-orbit"
          style={{
            background:
              'conic-gradient(from 0deg, #6b21d6 0%, #a855f7 45%, #facc15 70%, transparent 90%)',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3.5px), #000 0)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 3.5px), #000 0)',
          }}
        />
        {/* Inner counter-rotating subtle ring */}
        <div
          className="absolute inset-1.5 rounded-full jc-orbit-reverse opacity-75"
          style={{
            background:
              'conic-gradient(from 180deg, #4c1d95 0%, #c084fc 40%, transparent 65%)',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
          }}
        />
        {/* Center pulsing Jobscrafter round icon */}
        <div className="w-10 h-10 rounded-full bg-[#6b21d6] shadow-lg shadow-[#6b21d6]/30 flex items-center justify-center jc-pulse-ring overflow-hidden">
          <img
            src="/favicon.png?v=4"
            alt="Jobscrafter"
            className="w-10 h-10 object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-1">
        <p className="text-[12.5px] font-semibold text-[#161326] tracking-tight">{label}</p>
        <div className="w-24 h-1 rounded-full overflow-hidden bg-[#eae6f4]">
          <div className="h-full w-full jc-shimmer-bar rounded-full" />
        </div>
      </div>
    </div>
  );
}
