'use client';
import { DEMO } from '@/lib/registration';
import { PLAN } from '@/lib/registrationFields';
import { SITE } from '@/lib/site';

export default function Success({ form, result, method, onRestart }) {
  const via = { upi: 'UPI', card: 'card', nb: 'net banking' }[method];
  const timeline = [
    ['Details submitted', 'Login, business, contact and address details', 'done'],
    ['Payment received', `₹${PLAN.total} via ${via} · receipt sent to your email`, 'done'],
    ['Shop created', `Login details sent to ${form.vEmail}`, 'done'],
    ['Application is under process', 'Our team calls you to verify, usually within 24 hours', 'now'],
  ];

  return (
    <div className="reg-stack">
      <div className="reg-title">
        <p className="reg-kicker is-ok">{DEMO ? 'DEMO COMPLETE · NO PAYMENT TAKEN' : `PAYMENT SUCCESSFUL · ₹${PLAN.total}`}</p>
        <h1 tabIndex={-1}>{DEMO ? 'This is what you will see.' : 'Your shop is created.'}</h1>
        <p>
          {DEMO
            ? <>Online registration is not switched on yet, so <b>no shop was created</b> and your details were not saved or sent. To list your shop now, call {SITE.contact.phone} or {SITE.contact.phone2}.</>
            : 'Our admin team will connect with you soon to verify your details. Your shop goes live for customers once it is verified.'}
        </p>
      </div>

      <dl className="reg-card reg-rows">
        <div><dt>Shop ID</dt><dd>{result.shopId}</dd></div>
        <div><dt>Business</dt><dd>{form.biz} · {form.city}</dd></div>
        <div><dt>Login email</dt><dd>{form.vEmail}</dd></div>
        <div><dt>Payment ID</dt><dd>{result.paymentId}</dd></div>
      </dl>

      {DEMO && <p className="reg-kicker">AFTER A REAL REGISTRATION</p>}
      <ol className="reg-timeline">
        {timeline.map(([title, sub, state]) => (
          <li key={title} className={DEMO ? 'is-preview' : `is-${state}`}><b>{title}</b><span>{sub}</span></li>
        ))}
      </ol>

      <div className="reg-nav reg-nav-end">
        <a className="reg-ghost" href="/">Back to home</a>
        <button type="button" className="reg-link" onClick={onRestart}>Start a new registration</button>
      </div>
    </div>
  );
}
