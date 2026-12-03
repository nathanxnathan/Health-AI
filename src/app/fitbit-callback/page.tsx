import { Suspense } from 'react';
import ClientRedirect from './ClientRedirect';

// This is a Server Component by default in Next.js 13+ App Router
export default function FitbitCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-white">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
            <p className="text-gray-500">Please wait while we connect your Fitbit account.</p>
          </div>
        </div>
      }
    >
      <ClientRedirect />
    </Suspense>
  );
}
