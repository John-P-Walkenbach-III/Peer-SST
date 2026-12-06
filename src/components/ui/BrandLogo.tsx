interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  showSubtitle?: boolean;
  imageClassName?: string;
}

const SIZE_STYLES = {
  sm: {
    img: "w-9 h-9 rounded-lg",
    title: "text-lg",
  },
  md: {
    img: "w-11 h-11 rounded-xl",
    title: "text-xl",
  },
  lg: {
    img: "w-14 h-14 rounded-2xl",
    title: "text-2xl",
  },
  xl: {
    img: "w-20 h-20 rounded-2xl",
    title: "text-2xl",
  },
  "2xl": {
    img: "w-24 h-24 rounded-3xl",
    title: "text-3xl",
  },
} as const;

export function BrandLogo({
  size = "md",
  showSubtitle = false,
  imageClassName = "",
}: BrandLogoProps) {
  const current = SIZE_STYLES[size];

  return (
    <div className="flex items-center gap-3 min-w-0">
      <img
        src="/Peer-SST.jpg"
        alt="Peer-SST logo"
        className={`${current.img} ${imageClassName} object-cover border border-border bg-surface shrink-0`}
      />
      <div className="min-w-0">
        <div className={`font-serif ${current.title} leading-none text-ink truncate`}>
          Peer-SST
        </div>
        {showSubtitle && (
          <div className="text-xs text-ink-muted mt-1 truncate">
            12-Week Training Guide
          </div>
        )}
      </div>
    </div>
  );
}