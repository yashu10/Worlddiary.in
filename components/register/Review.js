'use client';
import { PLAN, hoursSummary, phone, suggestEmail } from '@/lib/registrationFields';

export default function Review({ form, photos, hoursOn, days, confirmed, setConfirmed, onEdit, onFixEmail, onBack, onCheckout }) {
  const suggestion = suggestEmail(form.vEmail);
  const sections = [
    { step: 1, title: 'LOGIN DETAILS', rows: [['Vendor name', form.vName], ['Vendor email', `${form.vEmail}  ✓ verified`], ['Vendor mobile', phone(form.vMobile)]] },
    { step: 2, title: 'BASIC INFORMATION', images: [['plate', 'Name plate'], ['logo', 'Logo']].filter(([k]) => photos[k]), rows: [['Business name', form.biz], ['Brand name', form.brand], ['GST number', form.gst], ['Business type', form.type], ['Business hours', hoursSummary(hoursOn, days)]] },
    { step: 3, title: 'CONTACT DETAILS', rows: [['Shop mobile', phone(form.shopMobile)], ['WhatsApp', phone(form.whatsapp)], ['Other / booking', form.other], ['Shop email', form.shopEmail], ['Instagram', form.insta], ['Website', form.web]] },
    { step: 4, title: 'BUSINESS ADDRESS', rows: [['Address', form.address], ['Area', form.area], ['City', form.city], ['State', form.state], ['Pincode', form.pin], ['Country', form.country]] },
  ];

  return (
    <div className="reg-stack">
      <div className="reg-title">
        <h1 tabIndex={-1}>Review your details</h1>
        <p>Check everything once, especially your email. Your login details are sent to it.</p>
      </div>

      {suggestion && (
        <div className="reg-warn" role="alert">
          <span>Your email ends in “{form.vEmail.split('@')[1]}”. Did you mean {suggestion}? You will need to verify it again.</span>
          <button type="button" className="reg-gold reg-gold-sm" onClick={() => onFixEmail(suggestion)}>Use {suggestion.split('@')[1]}</button>
        </div>
      )}

      {sections.map((s) => (
        <section className="reg-card" key={s.step}>
          <div className="reg-card-head">
            <h2>{s.title}</h2>
            <button type="button" className="reg-small" onClick={() => onEdit(s.step)} aria-label={`Edit ${s.title.toLowerCase()}`}>Edit</button>
          </div>
          {s.images?.length > 0 && (
            <div className="reg-thumbs">
              {s.images.map(([k, label]) => <figure key={k}><img src={photos[k]} alt={label} /><figcaption>{label}</figcaption></figure>)}
            </div>
          )}
          <dl className="reg-rows">
            {s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || '—'}</dd></div>)}
          </dl>
        </section>
      ))}

      <div className="reg-card reg-bill">
        <div><span>Shop Plan · 12 months</span><span>₹{PLAN.base}</span></div>
        <div><span>GST 18%</span><span>₹{PLAN.gst}</span></div>
        <div className="reg-total"><span>Total for 1 year</span><span>₹{PLAN.total}</span></div>
      </div>

      <label className="reg-confirm">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
        <span>I have checked my details. The email and mobile number are correct.</span>
      </label>

      <div className="reg-nav">
        <button type="button" className="reg-ghost" onClick={onBack}>Back</button>
        <button type="button" className="reg-gold" disabled={!confirmed} onClick={onCheckout}>Checkout · ₹{PLAN.total}</button>
      </div>
    </div>
  );
}
