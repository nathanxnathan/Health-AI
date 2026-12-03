'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileJson, CheckCircle, AlertCircle } from 'lucide-react';

function DataExportContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get('url');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url) {
      setStatus('error');
      setError('No download URL provided');
      return;
    }
    setStatus('ready');
  }, [url]);

  const handleDownload = () => {
    if (url) {
      window.location.href = url;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md">
          <Card className="p-8">
            {status === 'loading' && (
              <div className="flex flex-col items-center gap-4">
                <div className="h-16 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
                <p className="text-center text-slate-600 dark:text-slate-400">
                  Preparing your data export...
                </p>
              </div>
            )}

            {status === 'ready' && (
              <div className="flex flex-col items-center gap-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
                  <FileJson className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <div className="text-center">
                  <h1 className="mb-2 text-2xl font-bold">Your Data is Ready</h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    Download your complete Health AI data export. This file contains all your
                    profile, nutrition, and activity data.
                  </p>
                </div>
                <Button onClick={handleDownload} size="lg" className="w-full">
                  <Download className="mr-2 h-5 w-5" />
                  Download Data Export
                </Button>
                <p className="text-center text-xs text-slate-500 dark:text-slate-500">
                  This link will expire in 24 hours
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
                  <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <div className="text-center">
                  <h1 className="mb-2 text-xl font-bold text-red-600 dark:text-red-400">Error</h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    {error || 'Unable to load data export'}
                  </p>
                </div>
              </div>
            )}
          </Card>

          <div className="mt-6 rounded-lg bg-slate-100 p-4 dark:bg-slate-900">
            <h3 className="mb-2 text-sm font-semibold">What's included in this export?</h3>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <li>• Profile information and settings</li>
              <li>• Food and nutrition logs</li>
              <li>• Weight tracking history</li>
              <li>• Workout and exercise logs</li>
              <li>• Steps and activity data</li>
              <li>• Hydration records</li>
              <li>• Body fat measurements</li>
              <li>• Health vitals (if logged)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DataExportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <DataExportContent />
    </Suspense>
  );
}
