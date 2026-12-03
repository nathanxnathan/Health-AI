import { type Metadata } from 'next';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ChangelogEntryItem } from './changelog-entry';

const CHANGELOG_URL = 'https://cdn-stg.nanosgetech.site/healthai-stg/portal-stg/changelog.json';

async function getChangelog(): Promise<ChangelogEntry[]> {
  console.log(`[Changelog] Fetching from ${CHANGELOG_URL}...`);
  try {
    const res = await fetch(CHANGELOG_URL, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`[Changelog] Failed to fetch: ${res.status} ${res.statusText}`);
      throw new Error('Failed to fetch changelog');
    }

    const data = await res.json();
    console.log(`[Changelog] Successfully fetched ${data.length} entries.`);
    return data;
  } catch (error) {
    console.error('[Changelog] Fetch error:', error);
    return [];
  }
}

export const metadata: Metadata = {
  title: 'Staging Changelog - Health AI',
  description: 'Changelog and download links for Health AI staging builds.',
};

interface ChangelogEntry {
  version: string;
  date: string;
  downloadLink?: string;
  changes: string[];
  isOTA?: boolean;
}

export default async function StagingChangelog() {
  const changelogData = await getChangelog();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-[910px]">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Changelog</h1>
          <p className="text-lg text-muted-foreground">
            The latest updates and improvements to Health AI.
          </p>
        </div>

        <div className="relative space-y-0 pb-10">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[7px] top-2 bottom-0 w-[1px] bg-border md:left-0" />

          {changelogData.map((entry, index) => (
            <ChangelogEntryItem
              key={entry.isOTA ? `ota-${entry.version}` : entry.version}
              entry={entry}
              index={index}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
