import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, Copy, Loader2 } from 'lucide-react';
import { contactNeeds } from '../../data/portfolio';
import { siteData } from '../../data/site';
import { cn } from '../../lib/utils';
import { Stagger, StaggerItem, ease } from '../../motion';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Tell me a little more (at least 10 characters).';
  return e;
}

const fieldClass =
  'w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-[15px] text-snow placeholder:text-dim outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-signal focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(56,200,240,0.15)]';

/** Contact form that emails Chisomo directly through /api/contact (Vercel function + Resend). */
export const ContactForm: React.FC<{ className?: string }> = ({ className }) => {
  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' });
  const [need, setNeed] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, need: contactNeeds[need] }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus('sent');
      setValues({ name: '', email: '', message: '', company: '' });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteData.email}`;
    }
  };

  return (
    <div className={cn('relative w-full max-w-[720px]', className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: ease.out }}
            className="flex flex-col items-center gap-4 rounded-3xl border border-signal/40 bg-signal/[0.07] px-6 py-12 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-royal to-signal text-ink-950"
            >
              <Check size={28} strokeWidth={3} />
            </motion.span>
            <h3 className="m-0 font-display text-2xl font-bold">Message sent. Thank you!</h3>
            <p className="m-0 max-w-[28em] text-mist">It's in my inbox now. I usually reply within a day or two.</p>
            <button type="button" onClick={() => setStatus('idle')} className="min-h-11 font-semibold text-signal-light hover:text-signal-pale">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <Stagger className="flex flex-col gap-5 text-left">
              <StaggerItem>
                <div role="group" aria-label="What do you need?" className="flex flex-wrap gap-2.5">
                  {contactNeeds.map((n, i) => (
                    <motion.button
                      key={n}
                      type="button"
                      aria-pressed={need === i}
                      onClick={() => setNeed(i)}
                      whileTap={{ scale: 0.96 }}
                      className={cn(
                        'min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors',
                        need === i ? 'border-signal bg-signal/15 text-snow' : 'border-white/20 bg-white/[0.03] text-mist hover:border-white/40 hover:text-snow',
                      )}
                    >
                      {n}
                    </motion.button>
                  ))}
                </div>
              </StaggerItem>

              <StaggerItem className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="cf-name" className="text-sm font-medium text-mist">Your name</label>
                  <input id="cf-name" name="name" autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} className={cn(fieldClass, errors.name && 'border-[#FF8A8A]')} placeholder="Jane Banda" />
                  {errors.name && <span id="cf-name-err" className="text-[13px] text-[#FF9C9C]">{errors.name}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="cf-email" className="text-sm font-medium text-mist">Email</label>
                  <input id="cf-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined} className={cn(fieldClass, errors.email && 'border-[#FF8A8A]')} placeholder="jane@company.com" />
                  {errors.email && <span id="cf-email-err" className="text-[13px] text-[#FF9C9C]">{errors.email}</span>}
                </div>
              </StaggerItem>

              <StaggerItem className="flex flex-col gap-2">
                <label htmlFor="cf-message" className="text-sm font-medium text-mist">Tell me about it</label>
                <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-err' : undefined} className={cn(fieldClass, 'resize-y', errors.message && 'border-[#FF8A8A]')} placeholder="What are you building, and where are you stuck?" />
                {errors.message && <span id="cf-message-err" className="text-[13px] text-[#FF9C9C]">{errors.message}</span>}
              </StaggerItem>

              {/* Honeypot: hidden from people, bots fill it in */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="cf-company">Company</label>
                <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
              </div>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start gap-3 rounded-2xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 p-4 text-sm text-[#FFD0D0]">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <span>
                        {serverError} You can also email me directly at{' '}
                        <a href={`mailto:${siteData.email}`} className="font-semibold text-snow underline">{siteData.email}</a>.
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <StaggerItem className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-gradient-to-br from-royal to-signal px-7 text-base font-bold text-ink-950 transition-[transform,opacity] hover:scale-[1.03] disabled:opacity-80"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'sending' ? (
                      <motion.span key="s" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                        <Loader2 size={18} className="animate-spin" /> Sending…
                      </motion.span>
                    ) : (
                      <motion.span key="i" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                        Send message <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/25 px-6 text-[15px] text-snow transition-colors hover:border-signal"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy email address'}
                </button>
              </StaggerItem>
            </Stagger>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
