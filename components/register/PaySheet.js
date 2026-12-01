'use client';
import { useEffect, useRef } from 'react';
import { DEMO } from '@/lib/registration';
import { PLAN } from '@/lib/registrationFields';

const METHODS = [
  ['upi', 'UPI', 'GPay, PhonePe, Paytm or any UPI app'],
  ['card', 'Card', 'Visa, Mastercard, RuPay'],
  ['nb', 'Net banking', 'All major banks'],
];

/** Payment chunne ka popup. Yahan card ya bank ki koi jaankari nahi li jaati. */
export default function PaySheet({ method, setMethod, processing, error, onPay, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className="reg-pay" aria-labelledby="reg-pay-title"
      onCancel={(e) => { e.preventDefault(); if (!processing) onClose(); }}>
      <div className="reg-pay-head">
        <img src="/logo.svg" alt="" />
        <span><b id="reg-pay-title">World Diary</b><small>Shop Plan · 1 year</small></span>
        <strong>₹{PLAN.total}</strong>
      </div>
      {processing ? (
        <div className="reg-pay-wait" role="status"><i /><b>Processing…</b><span>Do not close or refresh this page.</span></div>
      ) : (
        <div className="reg-pay-body">
          {DEMO && <p className="reg-demo-note">Demo payment: no money is taken.</p>}
          <fieldset>
            <legend>PAYMENT OPTIONS</legend>
            {METHODS.map(([k, label, sub]) => (
              <label key={k} className={method === k ? 'is-on' : ''}>
                <input type="radio" name="reg-method" checked={method === k} onChange={() => setMethod(k)} />
                <span><b>{label}</b><small>{sub}</small></span>
              </label>
            ))}
          </fieldset>
          {error && <p className="reg-error" role="alert">{error}</p>}
          <button type="button" className="reg-gold" onClick={onPay}>{DEMO ? `Finish demo payment · ₹${PLAN.total}` : `Pay ₹${PLAN.total}`}</button>
          <button type="button" className="reg-link" onClick={onClose}>Cancel</button>
        </div>
      )}
    </dialog>
  );
}
