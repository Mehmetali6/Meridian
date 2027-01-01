import { useLang } from '@/lib/i18n';

export function AdSlot({ size = 'banner' }: { size?: 'banner' | 'large' }) {
  const { t } = useLang();
  const height = size === 'banner' ? 'h-[90px]' : 'h-[120px]';
  return (
    <div aria-hidden="true" data-ad-slot className={`mx-auto w-full max-w-5xl px-4 ${height}`}>
      <div className={`flex h-full items-center justify-center rounded-xl border border-slate-800/70 bg-slate-900/40 ${height}`}>
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-700">
          {t.adSlot}
        </span>
      </div>
    </div>
  );
}
