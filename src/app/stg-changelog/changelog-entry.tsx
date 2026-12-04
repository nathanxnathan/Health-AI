'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { publicAsset } from '@/lib/public-asset';

interface ChangelogEntry {
  version: string;
  date: string;
  downloadLink?: string;
  changes: string[];
  isOTA?: boolean;
}

interface ChangelogEntryItemProps {
  entry: ChangelogEntry;
  index: number;
}

export function ChangelogEntryItem({ entry, index }: ChangelogEntryItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const MAX_VISIBLE_CHANGES = 3;
  const hasMore = entry.changes.length > MAX_VISIBLE_CHANGES;
  const visibleChanges =
    hasMore && !isExpanded ? entry.changes.slice(0, MAX_VISIBLE_CHANGES) : entry.changes;

  return (
    <div className="relative pl-8 md:pl-10 pb-16 last:pb-0">
      {/* Timeline Dot */}
      {entry.isOTA ? (
        <div className="absolute left-[3px] top-[7px] h-2 w-2 rounded-full bg-muted-foreground/40 md:-left-[4px]" />
      ) : (
        <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-background bg-border ring-4 ring-background md:-left-[7px]" />
      )}

      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2
                className={`font-bold tracking-tight ${
                  entry.isOTA ? 'text-lg text-muted-foreground' : 'text-2xl'
                }`}
              >
                {entry.isOTA ? `OTA Update #${entry.version}` : `v${entry.version}`}
              </h2>
              {index === 0 && (
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/20">
                  Latest
                </span>
              )}
              {entry.isOTA && (
                <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border">
                  OTA
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-muted-foreground">{entry.date}</p>
          </div>

          {!entry.isOTA && entry.downloadLink && (
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="ghost" size="sm" className="h-9 gap-2 px-3 hover:bg-muted">
                <Link href={entry.downloadLink} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={publicAsset('/svg/apple-173-svgrepo-com.svg')}
                    alt="Apple"
                    width={14}
                    height={14}
                    className="dark:invert opacity-70"
                  />
                  <span className="text-xs font-semibold">iOS</span>
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm" className="h-9 gap-2 px-3 hover:bg-muted">
                <Link href={entry.downloadLink} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={publicAsset('/svg/android-social-media-svgrepo-com.svg')}
                    alt="Android"
                    width={14}
                    height={14}
                    className="opacity-70"
                  />
                  <span className="text-xs font-semibold">Android</span>
                </Link>
              </Button>
            </div>
          )}
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none">
          <ul className="m-0 list-none p-0 divide-y divide-border/40">
            {visibleChanges.map((change, i) => {
              const match = change.match(/^\[(Feature|Fixed|Improved)\]\s*(.*)$/i);
              if (match) {
                const type = match[1];
                const content = match[2];

                let typeStyles = 'bg-muted text-muted-foreground border-border';
                switch (type.toLowerCase()) {
                  case 'feature':
                    typeStyles =
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30';
                    break;
                  case 'fixed':
                    typeStyles =
                      'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 border-rose-200 dark:border-rose-500/30';
                    break;
                  case 'improved':
                    typeStyles =
                      'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400 border-blue-200 dark:border-blue-500/30';
                    break;
                }

                return (
                  <li
                    key={i}
                    className="flex gap-4 items-start py-3 text-base leading-relaxed text-muted-foreground group first:pt-0 last:pb-0"
                  >
                    <div className="flex h-[1.625rem] items-center shrink-0">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${typeStyles} w-[85px] text-center transition-colors`}
                      >
                        {type}
                      </span>
                    </div>
                    <span className="group-hover:text-foreground transition-colors">{content}</span>
                  </li>
                );
              }
              return (
                <li
                  key={i}
                  className="flex gap-3 py-3 text-base leading-relaxed text-muted-foreground pl-[101px] group first:pt-0 last:pb-0"
                >
                  <span className="group-hover:text-foreground transition-colors">{change}</span>
                </li>
              );
            })}
          </ul>

          {hasMore && (
            <div className="mt-4 flex justify-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs text-muted-foreground hover:text-foreground h-8 gap-2"
              >
                {isExpanded ? (
                  <>
                    Show Less <ChevronUp className="h-3 w-3" />
                  </>
                ) : (
                  <>
                    Show {entry.changes.length - MAX_VISIBLE_CHANGES} More{' '}
                    <ChevronDown className="h-3 w-3" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
