import { json, type MetaFunction } from '@remix-run/cloudflare';
import { ClientOnly } from 'remix-utils/client-only';
import { BaseChat } from '~/components/chat/BaseChat';
import { Chat } from '~/components/chat/Chat.client';
import styles from '~/components/chat/BaseChat.module.scss';

export const meta: MetaFunction = () => {
  return [{ title: 'Studio' }, { name: 'description', content: 'Create apps & websites with AI.' }];
};

export const loader = () => json({});

/**
 * Landing page component for Bolt
 * Note: Settings functionality should ONLY be accessed through the sidebar menu.
 * Do not add settings button/panel to this landing page as it was intentionally removed
 * to keep the UI clean and consistent with the design system.
 */
export default function Index() {
  return (
    <div className="flex flex-col min-h-full w-full bg-bolt-elements-background-depth-1">
      {/* Landing hero */}
      <section className="px-6 pt-10 pb-6">
        <div className="max-w-[1060px] mx-auto">
          <div className={`${styles.GlassHero} mb-4`}>
            <h1 className="text-3xl md:text-4xl font-semibold mb-2 text-bolt-elements-textPrimary">
              Build native apps, fast.
            </h1>
            <p className="text-bolt-elements-textSecondary mb-3">
              Generate, edit and ship cross‑platform apps with AI and Bolt Workbench.
            </p>
            <div className={`${styles.GlassHeroCtas} flex gap-2`}>
              <ClientOnly fallback={<BaseChat />}>{() => <Chat />}</ClientOnly>
            </div>
          </div>

          {/* Gallery */}
          <h2 className="text-xl font-semibold mb-2 text-bolt-elements-textPrimary">Published with Bolt</h2>
          <div className={`${styles.CardsGrid}`}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`${styles.FeatureCard} ${styles.GlassCard}`}>
                <div className="i-ph:app-window-duotone" />
                <div className="text-bolt-elements-textPrimary font-medium">Sample App #{i + 1}</div>
                <div className="text-bolt-elements-textSecondary text-sm">Open in Workbench</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
