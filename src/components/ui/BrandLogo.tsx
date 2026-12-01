import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
  asLink?: boolean;
}

export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showSubtext = true,
  asLink = true,
}: BrandLogoProps) {
  const ringClass = variant === 'light' ? 'ring-[#E2A8A1]/35' : 'ring-[#B87871]/35';

  const titleGradient =
    variant === 'light'
      ? 'bg-gradient-to-r from-[#FFF7F1] via-[#F0C8C2] to-[#B87871] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#17100E] via-[#3A221F] to-[#B87871] bg-clip-text text-transparent';

  const subColor = variant === 'light' ? 'text-[#E8BDB7]' : 'text-[#9E5D57]';
  const ruleGradient =
    variant === 'light'
      ? 'bg-gradient-to-r from-[#E8BDB7]/70 to-transparent'
      : 'bg-gradient-to-r from-[#B87871]/70 to-transparent';

  const sizeMap = {
    sm: { title: 'text-xl', sub: 'text-[7.5px]', box: 'w-9 h-9', px: 36 },
    md: { title: 'text-2xl md:text-[1.7rem]', sub: 'text-[8.5px] md:text-[9px]', box: 'w-10 h-10 md:w-11 md:h-11', px: 44 },
    lg: { title: 'text-3xl md:text-4xl', sub: 'text-[10px]', box: 'w-14 h-14', px: 56 },
  }[size];

  const inner = (
    <div className="inline-flex items-center gap-3 group">
      <div
        className={`relative ${sizeMap.box} rounded-lg overflow-hidden ring-1 ${ringClass} shadow-soft flex-shrink-0 transition-transform duration-300 group-hover:scale-105 bg-[#F8EADD]`}
      >
        <Image
          src="/images/brand/power-logo.jpg"
          alt="POWER CLOTHES Logo"
          fill
          sizes={`${sizeMap.px}px`}
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col items-start">
        <span
          className={`font-display ${sizeMap.title} font-bold tracking-[0.26em] leading-none uppercase ${titleGradient}`}
        >
          POWER
        </span>
        {showSubtext && (
          <div className="w-full mt-1">
            <div className={`h-px w-full ${ruleGradient} mb-0.5`} />
            <span
              className={`block font-body font-semibold ${sizeMap.sub} tracking-[0.44em] uppercase leading-none ${subColor}`}
            >
              Clothes
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (!asLink) return inner;
  return (
    <Link href="/" className="flex-shrink-0 focus:outline-none" aria-label="POWER CLOTHES Home">
      {inner}
    </Link>
  );
}
