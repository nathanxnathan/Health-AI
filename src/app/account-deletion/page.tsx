import { type Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Account Deletion — Health AI',
  description: 'How to delete your Health AI account and what data is removed or retained.',
};

export default function AccountDeletionPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto flex-1 max-w-4xl px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Account Deletion</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last Updated: March 9, 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="mb-3 text-xl font-semibold">Delete your Health AI account</h2>
            <p className="mb-3">
              You can request deletion of your Health AI account and associated data directly from
              the app.
            </p>
            <div className="rounded-lg border border-muted bg-muted/30 p-4">
              <ol className="list-decimal space-y-2 pl-6">
                <li>Open the Health AI app.</li>
                <li>Sign in to the account you want to delete.</li>
                <li>Go to your profile or settings screen.</li>
                <li>
                  Select <strong>Delete Account</strong>.
                </li>
                <li>Follow the confirmation steps to permanently remove your account.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">If you cannot access the app</h2>
            <p className="mb-2">
              If you are unable to sign in, you may request assistance by contacting us at{' '}
              <a className="font-medium underline" href="mailto:marketing@nanosingaporeshop.com">
                marketing@nanosingaporeshop.com
              </a>
              . Please include the email address linked to your Health AI account.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">What data is deleted</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Your account profile and sign-in related account data stored by Health AI.</li>
              <li>Your nutrition logs, meal records, and activity history stored in Health AI.</li>
              <li>Your weight, steps, and workout logs stored in Health AI.</li>
              <li>Your app preferences and other account-associated data stored in Health AI.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">What may be retained</h2>
            <p className="mb-2">
              We may retain limited information where required for legal obligations, security,
              fraud-prevention, dispute resolution, or regulatory compliance.
            </p>
            <p>
              Any retained information is kept only for the minimum period reasonably necessary for
              those purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Partial data deletion</h2>
            <p>
              Health AI currently supports full account deletion. If you want your data removed,
              please use the account deletion process described on this page.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Related policies</h2>
            <p className="mb-2">
              For more information about how Health AI collects, uses, and protects information,
              please review our privacy policy.
            </p>
            <Link className="font-medium underline" href="/privacy-policy">
              View Privacy Policy
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
