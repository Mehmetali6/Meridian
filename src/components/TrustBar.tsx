import { useLang } from '@/lib/i18n';

export function TrustBar() {
  const { t } = useLang();
  return (
    <div className="border-b border-slate-800/70 bg-[#070b16]">
      <p className="mx-auto w-full max-w-5xl px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500">
        {t.trustBar}
      </p>
    </div>
  );
}
