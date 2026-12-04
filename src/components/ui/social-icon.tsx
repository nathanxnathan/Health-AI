import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { publicAsset } from '@/lib/public-asset';

type SocialPlatform = 'tiktok' | 'facebook' | 'instagram' | 'youtube';

interface SocialIconProps {
  name: SocialPlatform;
  href: string;
  size?: number;
  className?: string;
}

const icons: Record<SocialPlatform, string> = {
  tiktok: '/svg/tiktok-svgrepo-com.svg',
  facebook: '/svg/facebook-svgrepo-com.svg',
  instagram: '/svg/instagram-svgrepo-com.svg',
  youtube: '/svg/youtube-svgrepo-com.svg',
};

export function SocialIcon({ name, href, size = 24, className }: SocialIconProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('transition-opacity hover:opacity-80 block', className)}
    >
      <Image
        src={publicAsset(icons[name])}
        alt={`${name} icon`}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="invert" // Invert colors since icons are black and bg is dark
      />
    </Link>
  );
}
