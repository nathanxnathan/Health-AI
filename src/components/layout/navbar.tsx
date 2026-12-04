'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Suspense } from 'react';
import { publicAsset } from '@/lib/public-asset';

interface NavbarProps {
  disableLogoClick?: boolean;
}

function NavbarContent({ disableLogoClick = false }: NavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isAppView = searchParams.get('mode') === 'app';
  const shouldDisableLogo = disableLogoClick || isAppView;
  const isContentPage = pathname !== '/';

  const logoContent = (
    <>
      <Image
        src={publicAsset('/3xLogo.png')}
        alt="Health AI Logo"
        fill
        className="object-contain object-left dark:hidden"
        priority
      />
      <Image
        src={publicAsset('/3xLogoWhite.png')}
        alt="Health AI Logo"
        fill
        className="object-contain object-left hidden dark:block"
        priority
      />
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div
        className={`container mx-auto flex h-16 items-center justify-between ${isContentPage ? 'max-w-[910px] px-4' : 'px-4 md:px-6'}`}
      >
        <div className="flex items-center gap-2">
          {shouldDisableLogo ? (
            <div className="relative h-10 w-32 md:h-12 md:w-40">{logoContent}</div>
          ) : (
            <Link href="/" className="relative h-10 w-32 md:h-12 md:w-40">
              {logoContent}
            </Link>
          )}
        </div>
        {pathname === '/' && !isAppView && (
          <div className="flex gap-2">
            <Button size="sm" asChild>
              <a href="#download">Get the App</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

export function Navbar(props: NavbarProps) {
  return (
    <Suspense>
      <NavbarContent {...props} />
    </Suspense>
  );
}
