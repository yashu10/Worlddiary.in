'use client';
import { useEffect, useRef, useState } from 'react';
import { DEMO, DEMO_OTP, sendOtp, verifyOtp, payAndCreateShop } from '@/lib/registration';
import { EMPTY, FIELDS, PLAN, STEP_NAMES, STEP_NOTES, defaultDays, digits, fieldError } from '@/lib/registrationFields';
import { SITE } from '@/lib/site';
import Field from './Fields';
import Review from './Review';
import PaySheet from './PaySheet';
import Success from './Success';

const MAX_PHOTO = 5 * 1024 * 1024;

export default function Registration() {
  // 0 shuru, 1-4 form, 5 review, 6 safal
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const [verified, setVerified] = useState('');
  const [otp, setOtp] = useState(null); // null = OTP abhi nahi bheja
  const [otpError, setOtpError] = useState('');
  const [resendIn, setResendIn] = useState(0);
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState({});
  const [photoError, setPhotoError] = useState('');
  const [hoursOn, setHoursOn] = useState(false);
  const [days, setDays] = useState(defaultDays);
  const [confirmed, setConfirmed] = useState(false);
  const [pay, setPay] = useState(null); // null | 'choose' | 'processing'
  const [payError, setPayError] = useState('');
  const [method, setMethod] = useState('upi');
  const [result, setResult] = useState(null);
  const toReview = useRef(false); // Review se Edit karke aaye hain
  const root = useRef(null);
  const firstRender = useRef(true);

  const emailVerified = verified !== '' && verified === form.vEmail.trim();
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setConfirmed(false); };

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  // Naye step par upar jaao aur heading par focus (screen reader ke liye)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo(0, 0);
    root.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [step]);

  // Bhara hua form galti se band na ho jaaye
  useEffect(() => {
    if (step === 0 || step === 6) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [step]);

  const go = (n) => { if (n === 5) toReview.current = false; setStep(n); setTried(false); };
  // Aage badho; Review se aaye the to seedha Review par wapas (agar baaki sab sahi bhara hai)
  const advance = (next) => {
    const complete = [1, 2, 3, 4].every((n) => FIELDS[n].every((f) => !fieldError(f, form)));
    go(toReview.current && complete ? 5 : next);
  };
  const editFromReview = (n) => { toReview.current = true; go(n); };

  const requestOtp = async () => {
    setBusy(true);
    setOtpError('');
    try {
      await sendOtp(form.vEmail.trim());
      setOtp('');
      setResendIn(30);
    } catch {
      setOtpError('Could not send the OTP. Please try again.');
    }
    setBusy(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (step === 3 && !form.shopMobile && digits(form.vMobile).length === 10) { set('shopMobile', form.vMobile); return; }

    const bad = FIELDS[step].find((f) => fieldError(f, form));
    if (bad) {
      setTried(true);
      root.current?.querySelector(`#reg-${bad.k}`)?.focus();
      return;
    }
    if (step === 1 && !emailVerified) {
      if (otp === null) { await requestOtp(); return; }
      if (otp.length !== 6) { setOtpError('Enter the 6-digit OTP.'); return; }
      setBusy(true);
      try {
        if (await verifyOtp(form.vEmail.trim(), otp)) {
          setVerified(form.vEmail.trim());
          setOtp(null);
          setResendIn(0);
          advance(2);
        } else setOtpError('Wrong OTP. Try again.');
      } catch {
        setOtpError('Could not check the OTP. Please try again.');
      }
      setBusy(false);
      return;
    }
    // Email badla ho to Review se pehle dobara verify hona zaroori hai
    if (step === 4 && !emailVerified) { go(1); return; }
    advance(step + 1);
  };

  const pickPhoto = (key) => (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > MAX_PHOTO) { setPhotoError('Choose an image up to 5 MB.'); return; }
    setPhotoError('');
    setPhotos((p) => { if (p[key]) URL.revokeObjectURL(p[key]); return { ...p, [key]: URL.createObjectURL(file) }; });
  };
  const removePhoto = (key) => setPhotos((p) => { URL.revokeObjectURL(p[key]); return { ...p, [key]: undefined }; });

  const payNow = async () => {
    setPay('processing');
    setPayError('');
    try {
      setResult(await payAndCreateShop(form, method));
      setPay(null);
      go(6);
    } catch {
      setPay('choose');
      setPayError('Payment did not go through. You have not been charged twice. Please try again.');
    }
  };

  const restart = () => {
    Object.values(photos).forEach((u) => u && URL.revokeObjectURL(u));
    setForm(EMPTY); setVerified(''); setOtp(null); setOtpError(''); setPhotos({}); setPhotoError('');
    setHoursOn(false); setDays(defaultDays()); setConfirmed(false); setMethod('upi'); setResult(null);
    toReview.current = false;
    go(0);
  };

  const nextLabel = step === 4 ? 'Review details'
    : step === 1 && !emailVerified ? (otp === null ? (busy ? 'Sending…' : 'Send OTP to email') : (busy ? 'Checking…' : 'Verify and continue'))
      : 'Continue';

  return (
    <main className="reg-main" ref={root}>
      {DEMO && (
        <p className="reg-demo" role="note">
          <b>Preview only.</b> No OTP email is sent, no money is taken and nothing is saved. To list your shop now, call {SITE.contact.phone}.
        </p>
      )}

      {step >= 1 && step <= 5 && (
        <nav className="reg-stepper" aria-label="Registration steps">
          <ol>
            {STEP_NAMES.map((name, i) => {
              const n = i + 1;
              return (
                <li key={name} className={n < step ? 'is-done' : n === step ? 'is-current' : ''}>
                  <button type="button" disabled={n >= step} aria-current={n === step ? 'step' : undefined} onClick={() => go(n)}>
                    <i /><span>{name}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p>Step {step} of 5 · {STEP_NAMES[step - 1]}</p>
        </nav>
      )}

      {step === 0 && (
        <div className="reg-stack reg-intro">
          <p className="reg-kicker">FOR SHOP OWNERS</p>
          <h1 tabIndex={-1}>List your shop yourself, in about 10 minutes.</h1>
          <p className="reg-lead">No agent in your area? Fill in your details, pay online and your shop is created. Our admin team then checks the details and connects with you.</p>
          <div className="reg-card">
            <h2>5 SHORT STEPS</h2>
            <ol className="reg-needs">
              {['Login details: name, email, mobile', 'Basic information about your business', 'Contact details for customers', 'Business address', `Review, then pay ₹${PLAN.total} (₹${PLAN.base} + GST, 1 year)`].map((t) => <li key={t}>{t}</li>)}
            </ol>
          </div>
          <button type="button" className="reg-gold" onClick={() => go(1)}>Start registration</button>
        </div>
      )}

      {step >= 1 && step <= 4 && (
        <form className="reg-stack" onSubmit={submit} noValidate>
          <div className="reg-title">
            <h1 tabIndex={-1}>{STEP_NAMES[step - 1]}</h1>
            <p>{STEP_NOTES[step - 1]}</p>
          </div>

          {step === 2 && (
            <div className="reg-uploads">
              {[['plate', 'Name plate photo', 'Optional · signboard'], ['logo', 'Business logo', 'Optional']].map(([key, label, sub]) => (
                <div key={key} className={`reg-upload ${photos[key] ? 'is-set' : ''}`}>
                  {photos[key] && <img src={photos[key]} alt="" />}
                  <label>
                    <input type="file" accept="image/*" onChange={pickPhoto(key)} />
                    <b>{label}</b><small>{photos[key] ? '✓ Added · tap to change' : sub}</small>
                  </label>
                  {photos[key] && <button type="button" onClick={() => removePhoto(key)} aria-label={`Remove ${label.toLowerCase()}`}>×</button>}
                </div>
              ))}
              {photoError && <p className="reg-error" role="alert">{photoError}</p>}
            </div>
          )}

          <div className="reg-grid">
            {FIELDS[step].map((field) => (
              <Field key={field.k} field={field} value={form[field.k] || ''}
                error={tried ? fieldError(field, form) : ''}
                disabled={field.k === 'vEmail' && otp !== null}
                hint={field.k === 'shopMobile' && form.vMobile && !form.shopMobile ? 'Tip: tap Continue to use your vendor mobile.' : ''}
                hours={{ hoursOn, setHoursOn, days, setDays }}
                onChange={(v) => set(field.k, v)} />
            ))}
          </div>

          {step === 1 && otp !== null && !emailVerified && (
            <div className="reg-card reg-otp">
              <label htmlFor="reg-otp"><b>Verify your email</b></label>
              <p>{DEMO ? `Demo: no email is sent. Use the code ${DEMO_OTP}.` : `We sent a 6-digit OTP to ${form.vEmail}. Check your inbox and spam folder.`}</p>
              <input id="reg-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="••••••" autoFocus
                aria-invalid={Boolean(otpError)} value={otp}
                onChange={(e) => { setOtp(digits(e.target.value)); setOtpError(''); }} />
              <div>
                <button type="button" className="reg-link" disabled={resendIn > 0 || busy} onClick={requestOtp}>{resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend OTP'}</button>
                <button type="button" className="reg-link is-muted" onClick={() => { setOtp(null); setOtpError(''); setResendIn(0); }}>Change email</button>
              </div>
            </div>
          )}
          {otpError && step === 1 && <p className="reg-error" role="alert">{otpError}</p>}
          {step === 1 && emailVerified && <p className="reg-verified">✓ Email verified · {form.vEmail}</p>}

          <div className="reg-nav">
            <button type="button" className="reg-ghost" onClick={() => go(step - 1)}>Back</button>
            <button type="submit" className="reg-gold" disabled={busy}>{nextLabel}</button>
          </div>
        </form>
      )}

      {step === 5 && (
        <Review form={form} photos={photos} hoursOn={hoursOn} days={days}
          confirmed={confirmed} setConfirmed={setConfirmed} onEdit={editFromReview} onBack={() => editFromReview(4)}
          onFixEmail={(email) => { set('vEmail', email); setVerified(''); setOtp(null); editFromReview(1); }}
          onCheckout={() => { setPayError(''); setPay('choose'); }} />
      )}

      {step === 6 && result && <Success form={form} result={result} method={method} onRestart={restart} />}

      {pay && <PaySheet method={method} setMethod={setMethod} processing={pay === 'processing'} error={payError} onPay={payNow} onClose={() => setPay(null)} />}
    </main>
  );
}
