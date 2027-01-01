import { useState, type FormEvent } from 'react';
import { X, Building2, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/lib/i18n';

type Category = 'advertising' | 'liquidity' | 'dataLicensing' | 'media';

export function InstitutionalDeskModal({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<Category>('liquidity');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit = company.trim().length > 1 && emailValid && message.trim().length > 5;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.desk.modalTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070f]/90 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg animate-pop-in rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0d1426] p-7 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 ring-1 ring-amber-500/30">
              <Building2 className="h-5 w-5 text-amber-400" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">{t.desk.modalTitle}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label={t.desk.close}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-400" />
            <p className="mt-4 font-display text-lg font-bold text-white">{t.desk.receiptTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{t.desk.receiptBody}</p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-display text-sm font-semibold text-[#0a0f1c] transition hover:bg-emerald-400 active:scale-[0.98]"
            >
              {t.desk.receiptOk}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                {t.desk.companyName}
              </span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                {t.desk.corporateEmail}
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                {t.desk.inquiryType}
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full appearance-none rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3 text-sm font-medium text-white outline-none transition focus:border-amber-500/70"
              >
                <option value="advertising">{t.desk.categories.advertising}</option>
                <option value="liquidity">{t.desk.categories.liquidity}</option>
                <option value="dataLicensing">{t.desk.categories.dataLicensing}</option>
                <option value="media">{t.desk.categories.media}</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
                {t.desk.message}
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
                className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20"
              />
            </label>

            {!canSubmit && (
              <p className="text-xs text-amber-400/80">{t.desk.invalidForm}</p>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-xl bg-amber-500 py-3 font-display text-sm font-bold text-[#0a0f1c] shadow-lg shadow-amber-500/20 transition enabled:hover:bg-amber-400 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
            >
              {t.desk.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
