import React from 'react';
import { useGameStore } from '../store';
import { translations } from '../i18n';
import { cn } from './UI';
import { rankStandings } from '../lib/gameStats';
import { CHROME, colorForSeat } from '../lib/vizTheme';

/**
 * Everyone below the winner, in the hero, so nobody has to scroll to the
 * scoresheet to find out where they finished. The winner(s) are already named
 * above, so the list starts at the next place. Totals stay small: the winning
 * score is the only hero figure.
 */
export default function Standings({ stats }) {
  const { language } = useGameStore();
  const t = (key) => translations[language][key] || key;

  const rest = rankStandings(stats?.players).filter((p) => p.place > 1);
  // Plan: hide when the hero has nothing to add beyond a single runner-up.
  if (rest.length < 2) return null;

  return (
    <div className="w-full md:w-64">
      <h3
        className="font-serif font-bold uppercase tracking-wide text-xs mb-1.5"
        style={{ color: CHROME.inkMuted }}
      >
        {t('standings')}
      </h3>
      <ol className="divide-y divide-brand-charcoal/5">
        {rest.map((p) => (
          <li key={p.id} className="flex items-center gap-2.5 py-1.5">
            <span
              className="w-5 text-right font-mono text-sm font-bold tabular-nums"
              style={{ color: CHROME.inkMuted }}
            >
              {p.place}
            </span>
            {/* The dot carries identity; the name stays in ink. */}
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: colorForSeat(p.seatIndex) }}
              aria-hidden="true"
            />
            <span className="flex-1 truncate font-serif font-bold text-brand-navy">{p.name}</span>
            {/* Colour by sign, as on the scoresheet. Totals line up in a column, so
                tabular figures belong here. */}
            <span
              className={cn(
                'font-bold tabular-nums',
                p.total < 0 ? 'text-brand-oxblood' : 'text-brand-teal'
              )}
            >
              {p.total}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
