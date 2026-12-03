'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function ClientRedirect() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Get all search params
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');
    const errorDescription = searchParams.get('error_description');

    // Construct the deep link URL
    let deepLink = 'healthai://fitbit-callback';

    // Append query parameters
    const params = new URLSearchParams();
    if (code) params.append('code', code);
    if (state) params.append('state', state);
    if (error) params.append('error', error);
    if (errorDescription) params.append('error_description', errorDescription);

    const queryString = params.toString();
    if (queryString) {
      deepLink += `?${queryString}`;
    }

    // Redirect to the app
    window.location.href = deepLink;

    // Optional: Fallback if app doesn't open (e.g. user on desktop)
    const timer = setTimeout(() => {
      // Could show a message or link to download the app
      console.log('App did not open automatically');
    }, 2000);

    return () => clearTimeout(timer);
  }, [searchParams]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white font-sans">
      <div className="text-center p-6 max-w-md">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Connecting Health AI</h1>
        <p className="text-gray-600 mb-8">
          We are redirecting you back to the Health AI app to complete your Fitbit connection.
        </p>
        <a
          href="healthai://fitbit-callback"
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Open App manually
        </a>
      </div>
    </div>
  );
}
