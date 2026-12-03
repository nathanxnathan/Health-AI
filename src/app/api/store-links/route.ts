import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEFAULT_APP_STORE_URL = 'https://apps.apple.com/app/health-ai-by-sge/id6759547309';
const DEFAULT_ANDROID_APK_URL =
  'https://loadly.io/manager/version/download/a49dc39ef93b27d81109999d2b0aa37c';

export async function GET() {
  return NextResponse.json({
    appStoreUrl:
      process.env.APP_STORE_URL || process.env.NEXT_PUBLIC_APP_STORE_URL || DEFAULT_APP_STORE_URL,
    playStoreUrl: process.env.PLAY_STORE_URL || process.env.NEXT_PUBLIC_PLAY_STORE_URL || '',
    androidApkUrl:
      process.env.ANDROID_APK_URL ||
      process.env.NEXT_PUBLIC_ANDROID_APK_URL ||
      DEFAULT_ANDROID_APK_URL,
  });
}
