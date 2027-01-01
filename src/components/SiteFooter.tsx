import { useState } from 'react';
import { X } from 'lucide-react';
import { useLang } from '@/lib/i18n';

type ModalKey = 'about' | 'methodology' | 'privacy' | 'terms' | 'disclaimer' | null;

export function SiteFooter({ onOpenDesk }: { onOpenDesk: () => void }) {
  const { t } = useLang();
  const [modal, setModal] = useState<ModalKey>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const modalContent: Record<
    Exclude<ModalKey, null>,
    { title: string; body: string }
  > = {
    about: { title: t.footer.about, body: t.footer.aboutBody },
    methodology: { title: t.footer.methodology, body: t.footer.methodologyBody },
    privacy: { title: t.footer.privacy, body: t.footer.privacyBody },
    terms: { title: t.footer.terms, body: t.footer.termsBody },
    disclaimer: { title: t.footer.disclaimer, body: t.footer.disclaimerBody },
  };

  const links: { key: ModalKey; label: string }[] = [
    { key: 'about', label: t.footer.about },
    { key: 'methodology', label: t.footer.methodology },
    { key: 'privacy', label: t.footer.privacy },
    { key: 'terms', label: t.footer.terms },
  ];

  return (
    <footer className="border-t border-slate-800 bg-[#070b16]">
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        {/* Mission */}
        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-400">
          {t.footer.mission}
        </p>

        {/* Link row */}
        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Legal">
          {links.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setModal(key)}
              className="text-xs font-medium text-slate-500 transition hover:text-amber-400"
            >
              {label}
            </button>
          ))}
          <button
            onClick={onOpenDesk}
            className="text-xs font-medium text-slate-500 transition hover:text-amber-400"
          >
            {t.footer.contact}
          </button>
          <button
            onClick={() => setModal('disclaimer')}
            className="text-xs font-semibold text-rose-400/80 transition hover:text-rose-300"
          >
            {t.footer.disclaimer}
          </button>
        </nav>
<div className="mt-5 flex justify-center">
  <a
    href="https://bullionvault.com/from/MERIDIANBULL"
    target="_blank"
    rel="noopener noreferrer sponsored"
    className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
  >
    Buy &amp; Store Physical Gold (BullionVault) →
  </a>
</div>

     <div className="mt-4 text-center text-sm font-medium text-amber-400">
  Contact: <a href="mailto:meridianbullion@gmail.com" className="underline">meridianbullion@gmail.com</a>
</div>
   {/* FAQ */}
        <section className="mt-10" aria-label={t.footer.faqTitle}>
          <h2 className="text-center font-display text-sm font-bold uppercase tracking-widest text-slate-400">
            {t.footer.faqTitle}
          </h2>
          <div className="mx-auto mt-4 max-w-2xl space-y-2">
            {t.footer.faq.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-slate-200 transition hover:bg-slate-800/50"
                  >
                    {item.q}
                    <span className={`text-slate-500 transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {open && (
                    <p className="animate-fade-up border-t border-slate-800 px-4 py-3 text-xs leading-relaxed text-slate-400">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <p className="mt-10 text-center text-[11px] text-slate-600">{t.footer.copyright}</p>
      </div>

      {/* Modal */}
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalContent[modal].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070f]/90 p-4 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-lg animate-pop-in rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0d1426] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="font-display text-lg font-bold text-white">{modalContent[modal].title}</h2>
              <button
                onClick={() => setModal(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{modalContent[modal].body}</p>
          </div>
        </div>
      )}
    </footer>
  );
}
