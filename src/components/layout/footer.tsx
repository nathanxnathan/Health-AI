import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-[#141414] border-t border-white/10 py-8">
      <div className="container mx-auto px-4 md:px-6 text-center flex flex-col gap-4">
        <div className="flex justify-center gap-6 text-sm text-white/60">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
        </div>
        <p className="text-sm text-white/40">
          Copyright 2025 Singapore Ecommerce Centre Pte Ltd (202013113R), All Right Reserved
        </p>
      </div>
    </footer>
  );
}
