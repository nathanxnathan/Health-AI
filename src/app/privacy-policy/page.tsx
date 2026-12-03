import { type Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — Health AI',
  description: 'Privacy Policy for Health AI application.',
};

export default function PrivacyPolicy() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last Updated: February 25, 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
            <p className="mb-2">
              Welcome to Health AI ("we," "our," or "us"). We are committed to protecting your
              privacy and ensuring you have a positive experience on our mobile application and
              website.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our application. Please read this privacy policy carefully.
              If you do not agree with the terms of this privacy policy, please do not access the
              application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Collection of Your Information</h2>
            <p className="mb-2">
              We may collect information about you in a variety of ways. The information we may
              collect via the Application includes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Personal Data:</strong> Personally identifiable information, such as your
                name, email address, and demographic information (such as age, gender, height,
                weight) that you voluntarily give to us when you register with the Application.
              </li>
              <li>
                <strong>Health & Fitness Data:</strong> We collect health-related data such as step
                count, calories burned, weight, and other fitness metrics directly from your
                device&apos;s health services (Apple HealthKit, Google Health Connect, Fitbit, etc.){' '}
                <strong>only with your explicit permission</strong>. We do not use this data for
                marketing or advertising purposes.
              </li>
              <li>
                <strong>Image Data (AI Processing):</strong> When you use our AI-powered food
                scanning feature, you may capture or upload images of your meals. These images are
                transmitted from your device to our servers and then{' '}
                <strong>
                  sent to a third-party AI service (Google Gemini, operated by Google LLC)
                </strong>{' '}
                for analysis and nutritional estimation. By using this feature, you consent to your
                food images being processed by Google&apos;s AI models. Please see Section 3
                (&quot;Third-Party AI Processing&quot;) below for full details.
              </li>
              <li>
                <strong>Derivative Data:</strong> Information our servers automatically collect when
                you access the Application, such as your native actions that are integral to the
                Application.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Third-Party AI Processing</h2>
            <div className="p-4 bg-muted/30 border border-muted rounded-lg space-y-3">
              <p className="font-semibold">
                ⚠️ Important: Your Food Images Are Processed by Google&apos;s AI
              </p>
              <p>
                Our food scanning feature uses{' '}
                <strong>Google Gemini (a large language model operated by Google LLC)</strong> to
                analyse your food images and estimate nutritional content such as calories, protein,
                carbohydrates, and fat. When you use this feature:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Your food image is transmitted from your device to our servers, and then sent to
                  Google&apos;s Gemini API for processing.
                </li>
                <li>
                  <strong>Only the food image and a text prompt</strong> describing the analysis
                  task are sent to Google. We do <strong>not</strong> send your name, email, account
                  information, or any other personally identifiable information to Google as part of
                  this request.
                </li>
                <li>
                  Google processes the image to generate a nutritional estimate and returns the
                  result to our servers. Google may temporarily process the image data in accordance
                  with their API terms of service.
                </li>
                <li>
                  We access Google Gemini through a third-party API routing service (OpenRouter).
                  Neither Google nor OpenRouter retains your images for training their AI models
                  when accessed via their paid API services.
                </li>
                <li>
                  You may choose <strong>not</strong> to use the AI food scanning feature. You can
                  always log your meals manually without any image being sent to a third-party AI.
                </li>
              </ul>
              <p className="text-sm text-muted-foreground">
                For more information on how Google handles data, please refer to{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-blue-500"
                >
                  Google&apos;s Privacy Policy
                </a>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Use of Your Information</h2>
            <p className="mb-2">
              Having accurate information about you permits us to provide you with a smooth,
              efficient, and customized experience. Specifically, we may use information collected
              about you via the Application to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Create and manage your account.</li>
              <li>
                Provide personalised health insights and recommendations using AI analysis
                (including sending food images to Google Gemini for nutritional estimation).
              </li>
              <li>
                Calculate daily caloric needs and macronutrient targets based on your profile.
              </li>
              <li>
                Monitor and analyse usage and trends to improve your experience with the
                Application.
              </li>
              <li>Notify you of updates to the Application.</li>
            </ul>
            <p className="mt-4 text-sm font-semibold">
              Note regarding HealthKit and Health Connect Data:
            </p>
            <p className="text-sm">
              We do not use information gained through the use of HealthKit or Health Connect for
              advertising or similar services. We do not sell your health data to advertising
              platforms, data brokers, or information resellers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Disclosure of Your Information</h2>
            <p>
              We may share information we have collected about you in certain situations. Your
              information may be disclosed as follows:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                <strong>By Law or to Protect Rights:</strong> If we believe the release of
                information about you is necessary to respond to legal process, to investigate or
                remedy potential violations of our policies, or to protect the rights, property, and
                safety of others, we may share your information as permitted or required by any
                applicable law, rule, or regulation.
              </li>
              <li>
                <strong>Third-Party AI Providers:</strong> When you use the AI food scanning
                feature, your food images are sent to Google LLC (via their Gemini API) for
                nutritional analysis. Only the image and an analysis prompt are shared — no personal
                account data is included. See Section 3 for full details.
              </li>
              <li>
                <strong>Service Providers:</strong> We may share your information with third parties
                that perform services for us or on our behalf, including cloud hosting, data
                storage, and API routing services (such as OpenRouter for AI model access). These
                third parties are bound by confidentiality and data processing agreements.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Data Retention & Deletion</h2>
            <p className="mb-2">
              We retain your personal information only for as long as is necessary for the purposes
              set out in this Privacy Policy. You have the right to request the deletion of your
              account and all associated data at any time directly within the Application&apos;s
              settings or by contacting us. Upon request, we will permanently delete your personal
              data from our active databases.
            </p>
            <p className="mb-2">
              You can also review our public account deletion instructions here:{' '}
              <Link href="/account-deletion" className="underline text-blue-500">
                Account Deletion
              </Link>
              .
            </p>
            <p>
              Food images sent to Google Gemini for analysis are processed in real time and are not
              stored by Google beyond the processing duration required by their API terms of
              service. We store processed nutritional results on our servers but do not retain the
              original images after analysis is complete.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your
              personal information. All data transmitted between your device, our servers, and
              third-party AI services is encrypted using industry-standard TLS/SSL protocols. While
              we have taken reasonable steps to secure the personal information you provide to us,
              please be aware that despite our efforts, no security measures are perfect or
              impenetrable, and no method of data transmission can be guaranteed against any
              interception or other type of misuse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Your Choices & Consent</h2>
            <p className="mb-2">You have the following choices regarding your data:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>AI Food Scanning:</strong> Use of the AI food scanning feature is entirely
                optional. You may log meals manually at any time without your images being sent to
                any third-party AI service.
              </li>
              <li>
                <strong>Account Deletion:</strong> You may delete your account and all associated
                data at any time from within the Application settings.
              </li>
              <li>
                <strong>Health Data Permissions:</strong> You may revoke access to HealthKit, Health
                Connect, or Fitbit data at any time through your device&apos;s settings.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">9. Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <address className="mt-2 not-italic">
              <strong>Singapore Ecommerce Centre Pte Ltd</strong>
              <br />
              Email: marketing@nanosingaporeshop.com
              <br />
              Website: sgecentre.com
            </address>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
