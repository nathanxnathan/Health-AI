'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  BarChart3,
  Calculator,
  Download,
  Dumbbell,
  Utensils,
  Watch,
  CheckCircle2,
  MapPin,
  Globe,
  Mail,
  Zap,
} from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { FadeIn, FadeInStagger } from '@/components/ui/fade-in';

const DEFAULT_APP_STORE_URL = 'https://apps.apple.com/app/health-ai-by-sge/id6759547309';
const DEFAULT_GOOGLE_STORE_URL = 'https://play.google.com/store/apps/details?id=com.healthai.sg';
const DEFAULT_ANDROID_APK_URL =
  'https://loadly.io/manager/version/download/a49dc39ef93b27d81109999d2b0aa37c';

interface StoreLinks {
  appStoreUrl: string;
  playStoreUrl: string;
  androidApkUrl: string;
}

interface StoreBadgeLinkProps {
  href: string;
  ariaLabel: string;
  badgeSrc: string;
  badgeAlt: string;
  className: string;
}

function StoreBadgeLink({ href, ariaLabel, badgeSrc, badgeAlt, className }: StoreBadgeLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      <span
        role="img"
        aria-label={badgeAlt}
        className="block h-full w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${badgeSrc})` }}
      />
    </a>
  );
}

interface StoreBadgeButtonProps {
  onClick: () => void;
  badgeSrc: string;
  badgeAlt: string;
  className: string;
}

function StoreBadgeButton({ onClick, badgeSrc, badgeAlt, className }: StoreBadgeButtonProps) {
  return (
    <button onClick={onClick} className={className} type="button" aria-label={badgeAlt}>
      <span
        role="img"
        aria-label={badgeAlt}
        className="block h-full w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${badgeSrc})` }}
      />
    </button>
  );
}

export default function Home() {
  const [storeLinks, setStoreLinks] = useState<StoreLinks>({
    appStoreUrl: DEFAULT_APP_STORE_URL,
    playStoreUrl: DEFAULT_GOOGLE_STORE_URL,
    androidApkUrl: DEFAULT_ANDROID_APK_URL,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadStoreLinks() {
      try {
        const response = await fetch('/api/store-links', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as Partial<StoreLinks>;

        if (!isMounted) {
          return;
        }

        setStoreLinks({
          appStoreUrl: data.appStoreUrl || DEFAULT_APP_STORE_URL,
          playStoreUrl: data.playStoreUrl || DEFAULT_GOOGLE_STORE_URL,
          androidApkUrl: data.androidApkUrl || DEFAULT_ANDROID_APK_URL,
        });
      } catch {
        // Fall back to defaults silently.
      }
    }

    loadStoreLinks();

    return () => {
      isMounted = false;
    };
  }, []);

  const { appStoreUrl, playStoreUrl, androidApkUrl } = storeLinks;
  const hasPlayStoreUrl = Boolean(playStoreUrl);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden selection:bg-primary/10 selection:text-primary">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-16 md:py-24 lg:py-32 xl:py-40 overflow-hidden relative">
          {/* Background Gradients - Light Mode "Vibes" */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10 opacity-70 pointer-events-none" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[100px] -z-10 opacity-60 pointer-events-none" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-16 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-8">
                <FadeIn delay={100} className="space-y-6">
                  <Badge
                    variant="secondary"
                    className="w-fit bg-primary/5 text-primary hover:bg-primary/10 border-primary/10 px-4 py-1.5 backdrop-blur-md transition-colors"
                  >
                    <Watch className="mr-2 h-3.5 w-3.5" />
                    <span className="font-medium">Now with Fitbit & Apple Health Sync</span>
                  </Badge>

                  <h1 className="text-4xl md:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] text-foreground">
                    Your AI Health <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary">
                      Companion
                    </span>
                  </h1>

                  <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed font-light">
                    Track calories with photos, sync with your favorite wearables, and get
                    personalized insights to reach your goals faster.
                  </p>
                </FadeIn>

                <FadeIn delay={300} className="flex flex-col sm:flex-row gap-4 pt-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-row flex-wrap items-center gap-4">
                      <StoreBadgeLink
                        href={appStoreUrl}
                        ariaLabel="Download Health AI on the App Store"
                        badgeSrc="/svg/appstore.svg"
                        badgeAlt="Download on App Store"
                        className="inline-block relative w-[160px] h-[50px] md:w-[180px] md:h-[54px] transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/5 ring-1 ring-black/5 rounded-xl overflow-hidden cursor-pointer"
                      />
                      {hasPlayStoreUrl ? (
                        <StoreBadgeLink
                          href={playStoreUrl}
                          ariaLabel="Download Health AI on Google Play"
                          badgeSrc="/svg/googlestore.svg"
                          badgeAlt="Get it on Google Play"
                          className="inline-block relative w-[160px] h-[50px] md:w-[180px] md:h-[54px] transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/5 ring-1 ring-black/5 rounded-xl overflow-hidden cursor-pointer"
                        />
                      ) : (
                        <StoreBadgeButton
                          onClick={() =>
                            toast.info('Google Play Version Coming Soon', {
                              description: 'The Android app is currently in review.',
                            })
                          }
                          badgeSrc="/svg/googlestore.svg"
                          badgeAlt="Get it on Google Play"
                          className="inline-block relative w-[160px] h-[50px] md:w-[180px] md:h-[54px] transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/5 ring-1 ring-black/5 rounded-xl overflow-hidden cursor-pointer"
                        />
                      )}
                    </div>
                  </div>
                </FadeIn>

                <FadeIn
                  delay={500}
                  className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground/60 pt-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Free to start</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-primary/20" />
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>No ads</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-primary/20" />
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Cancel anytime</span>
                  </div>
                </FadeIn>
              </div>

              {/* App Mockups - Refined & Clean */}
              <FadeIn
                delay={600}
                className="flex items-center justify-center relative mt-16 lg:mt-0"
              >
                {/* Glow effect behind phone */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[700px] bg-gradient-to-tr from-primary/20 to-blue-400/20 rounded-full blur-[60px] -z-10" />

                {/* Main Phone - iPhone Style */}
                <div className="relative z-20 mx-auto border-gray-900 bg-gray-900 border-[8px] rounded-[3rem] h-[700px] w-[320px] shadow-2xl ring-1 ring-black/5">
                  {/* Buttons */}
                  <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[11px] top-[124px] rounded-s-lg"></div>
                  <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[11px] top-[178px] rounded-s-lg"></div>
                  <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[11px] top-[142px] rounded-e-lg"></div>

                  {/* Screen Content */}
                  <div className="rounded-[2.5rem] overflow-hidden w-full h-full bg-white relative">
                    <Image
                      src="/app_home.PNG"
                      alt="Health AI App Home Screen"
                      fill
                      className="object-cover w-full h-full"
                      priority
                    />
                    {/* Subtle Reflection */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Secondary Phone (Floating behind) */}
                <div className="absolute top-1/2 left-1/2 transform translate-x-24 -translate-y-12 rotate-6 opacity-60 lg:translate-x-28 lg:-translate-y-16 z-10 scale-90 blur-[0.5px]">
                  <div className="relative mx-auto border-gray-900 bg-gray-900 border-[8px] rounded-[2.5rem] h-[650px] w-[300px] shadow-xl ring-1 ring-black/5">
                    <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white relative">
                      <Image
                        src="/app_home2.PNG"
                        alt="Health AI App Features"
                        fill
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Features Grid - Clean Glassmorphism */}
        <section
          id="features"
          className="w-full py-24 lg:py-32 bg-slate-50/50 relative overflow-hidden"
        >
          {/* Subtle background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none"></div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <FadeIn className="flex flex-col items-center justify-center space-y-6 text-center mb-20">
              <Badge
                variant="outline"
                className="w-fit mx-auto border-primary/20 bg-primary/5 text-primary px-4 py-1"
              >
                Powerful Features
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                Everything you need to succeed
              </h2>
              <p className="max-w-[800px] text-muted-foreground md:text-xl/relaxed font-light">
                We combine cutting-edge AI with intuitive design to make health tracking effortless.
              </p>
            </FadeIn>

            <FadeInStagger className="grid mx-auto max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Utensils,
                  title: 'AI Food Tracking',
                  desc: 'Snap a photo of your meal. Our AI identifies ingredients and calculates calories in seconds.',
                },
                {
                  icon: Watch,
                  title: 'Wearable Sync',
                  desc: 'Automatically syncs with Apple Health and Fitbit. View all your activity in one place.',
                },
                {
                  icon: Zap,
                  title: 'Daily Reminders',
                  desc: 'Set custom reminders for breakfast, lunch, dinner, and workouts so you never forget to log your progress.',
                },
                {
                  icon: BarChart3,
                  title: 'Progress Tracking',
                  desc: 'Visualize your weight loss journey with interactive charts, milestones, and streaks.',
                },
                {
                  icon: Calculator,
                  title: 'Adaptive Goals',
                  desc: 'Your calorie and macro targets adjust automatically as you lose weight and get fitter.',
                },
                {
                  icon: Dumbbell,
                  title: 'Workout Logging',
                  desc: 'Log your exercises and track calories burned to keep your fitness goals on track.',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group relative p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 duration-300"
                >
                  <div className="relative z-10">
                    <div className="p-3 w-fit rounded-2xl bg-primary/5 mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <feature.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed font-light group-hover:text-foreground/80 transition-colors">
                      {feature.desc}
                    </p>
                  </div>
                  {/* Decorative corner glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-tr-[2rem] pointer-events-none" />
                </div>
              ))}
            </FadeInStagger>
          </div>
        </section>

        {/* CTA Section - Premium Dark Contrast */}
        <section id="download" className="w-full py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="relative rounded-[2.5rem] bg-[#141414] overflow-hidden border border-white/10">
              {/* Background Shapes */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 opacity-20"></div>

              <div className="relative z-10 px-6 py-20 md:px-12 md:py-32 flex flex-col items-center justify-center text-center">
                <FadeIn className="space-y-6 max-w-3xl">
                  <h2 className="text-3xl md:text-5xl md:leading-tight font-bold tracking-tight text-white">
                    Ready to start your <br />
                    <span className="text-blue-100">health journey?</span>
                  </h2>
                  <p className="text-white/80 md:text-xl/relaxed font-light max-w-xl mx-auto">
                    Join thousands of users who are transforming their lives with Health AI.
                  </p>
                </FadeIn>

                <FadeIn delay={200} className="grid w-full max-w-5xl gap-6 pt-10 md:grid-cols-2">
                  <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left backdrop-blur-sm">
                    <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                      iPhone
                    </div>
                    <h3 className="text-2xl font-semibold text-white">
                      Download from the App Store
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      The iOS version is approved and live. Install the latest public release
                      directly from Apple.
                    </p>
                    <div className="mt-6">
                      <StoreBadgeLink
                        href={appStoreUrl}
                        ariaLabel="Download Health AI on the App Store"
                        badgeSrc="/svg/appstore.svg"
                        badgeAlt="Download on App Store"
                        className="inline-block relative h-[54px] w-[180px] transition-all hover:scale-105 hover:shadow-xl hover:shadow-black/20 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-white/5 to-white/5 p-6 text-left backdrop-blur-sm">
                    <div className="mb-5 inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-blue-100">
                      Android
                    </div>
                    <h3 className="text-2xl font-semibold text-white">Choose Play Store or APK</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {hasPlayStoreUrl
                        ? 'Google Play is now available, and you can still use the direct APK download if you prefer.'
                        : 'Google Play is still under review. You can wait for the store release or install the latest APK right away.'}
                    </p>
                    <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                      {hasPlayStoreUrl ? (
                        <StoreBadgeLink
                          href={playStoreUrl}
                          ariaLabel="Download Health AI on Google Play"
                          badgeSrc="/svg/googlestore.svg"
                          badgeAlt="Get it on Google Play"
                          className="inline-block relative h-[50px] w-[160px] transition-all hover:scale-105 hover:shadow-xl hover:shadow-black/20 cursor-pointer sm:h-[54px] sm:w-[180px]"
                        />
                      ) : (
                        <StoreBadgeButton
                          onClick={() =>
                            toast.info('Google Play Version Coming Soon', {
                              description: 'The Android app is currently in review.',
                            })
                          }
                          badgeSrc="/svg/googlestore.svg"
                          badgeAlt="Get it on Google Play"
                          className="inline-block relative h-[50px] w-[160px] transition-all hover:scale-105 hover:shadow-xl hover:shadow-black/20 cursor-pointer sm:h-[54px] sm:w-[180px]"
                        />
                      )}
                      <a
                        href={androidApkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-all hover:bg-white/15 hover:shadow-lg hover:shadow-black/10 sm:h-[54px] sm:rounded-xl sm:bg-white sm:px-5 sm:text-sm sm:text-[#141414] sm:hover:scale-105 sm:hover:bg-white/90 sm:hover:shadow-xl sm:hover:shadow-black/20"
                      >
                        <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <span>Direct APK Download</span>
                      </a>
                    </div>
                    <p className="mt-4 text-xs text-white/50">
                      {hasPlayStoreUrl
                        ? 'Choose Google Play for the store release, or use the direct APK download for manual installation.'
                        : 'Best for Android users who want immediate access before Google Play approval.'}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn
                  delay={400}
                  className="mt-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-2"
                >
                  <Zap className="h-4 w-4 text-blue-300" />
                  <p className="text-sm text-white/90 font-light">
                    {hasPlayStoreUrl
                      ? 'iOS and Google Play are available now, and the Android APK is also ready to download. Syncs with Apple Health & Fitbit.'
                      : 'iOS is available now, Google Play is in review, and the Android APK is ready to download. Syncs with Apple Health & Fitbit.'}
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section - Sleek Dark Footer (Retained & Polished) */}
        <section className="w-full py-24 lg:py-32 bg-[#141414] text-white relative overflow-hidden border-t border-white/10">
          {/* Background Shapes */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 opacity-20"></div>

          {/* Subtle Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center text-center space-y-16">
              <FadeIn className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                  Get in Touch
                </h2>
                <p className="text-white/60 md:text-lg max-w-[600px] mx-auto font-light">
                  We'd love to hear from you. Reach out for support or partnerships.
                </p>
              </FadeIn>

              <FadeInStagger className="grid gap-6 md:grid-cols-3 w-full max-w-5xl">
                {/* Location */}
                <div className="group flex flex-col items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] duration-300 h-full min-h-[320px]">
                  <div className="p-4 rounded-2xl bg-white/10 mb-6 group-hover:bg-primary/30 transition-colors">
                    <MapPin className="h-6 w-6 text-white group-hover:text-blue-200 transition-colors" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Visit Us</h3>
                  <div className="text-white/60 leading-relaxed font-light">
                    <p>50 Ubi Crescent,</p>
                    <p>#01-08 Ubi Techpark,</p>
                    <p>Singapore 408568</p>
                  </div>
                </div>

                {/* Website */}
                <div className="group flex flex-col items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] duration-300 h-full min-h-[320px]">
                  <div className="p-4 rounded-2xl bg-white/10 mb-6 group-hover:bg-primary/30 transition-colors">
                    <Globe className="h-6 w-6 text-white group-hover:text-blue-200 transition-colors" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Website</h3>
                  <a
                    href="https://sgecentre.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white transition-colors font-light"
                  >
                    sgecentre.com
                  </a>
                </div>

                {/* Email */}
                <div className="group flex flex-col items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] duration-300 h-full min-h-[320px]">
                  <div className="p-4 rounded-2xl bg-white/10 mb-6 group-hover:bg-primary/30 transition-colors">
                    <Mail className="h-6 w-6 text-white group-hover:text-blue-200 transition-colors" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Email</h3>
                  <a
                    href="mailto:marketing@nanosingaporeshop.com"
                    className="text-white/60 hover:text-white transition-colors break-all font-light"
                  >
                    marketing@
                    <br />
                    nanosingaporeshop.com
                  </a>
                </div>
              </FadeInStagger>

              <FadeIn
                delay={400}
                className="flex flex-col items-center gap-8 pt-8 w-full border-t border-white/5 max-w-4xl"
              >
                <p className="text-xs font-medium tracking-[0.2em] text-white/30 uppercase">
                  Follow Our Journey
                </p>
                <div className="flex gap-10 items-center">
                  {[
                    { name: 'tiktok', href: 'https://www.tiktok.com/@nanosingaporesg' },
                    { name: 'facebook', href: 'https://www.facebook.com/nanosingaporeSG' },
                    { name: 'instagram', href: 'https://www.instagram.com/nanosingaporesg/' },
                    {
                      name: 'youtube',
                      href: 'https://www.youtube.com/channel/UCdCpe4PtKqdscH8u5sXPcRg',
                      size: 28,
                    },
                  ].map((social, i) => (
                    <div
                      key={i}
                      className="transition-transform hover:scale-110 duration-200 opacity-70 hover:opacity-100"
                    >
                      <SocialIcon
                        name={social.name as any}
                        href={social.href}
                        size={social.size || 24}
                      />
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
