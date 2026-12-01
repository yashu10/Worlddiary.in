'use client';
import { DAYS, TIMES, TYPES, digits } from '@/lib/registrationFields';

function Hours({ hoursOn, setHoursOn, days, setDays }) {
  const setDay = (d, patch) => setDays((all) => ({ ...all, [d]: { ...all[d], ...patch } }));
  const copyMonday = () => setDays((all) => Object.fromEntries(
    DAYS.map((d) => [d, all[d].on ? { ...all[d], open: all.Mon.open, close: all.Mon.close } : all[d]])));

  return (
    <div className="reg-card reg-hours">
      <label className="reg-check">
        <span><b>Business hours</b><small>Optional · tick to set opening hours</small></span>
        <input type="checkbox" checked={hoursOn} onChange={(e) => setHoursOn(e.target.checked)} />
      </label>
      {hoursOn && (
        <div className="reg-days">
          {DAYS.map((d) => {
            const x = days[d];
            return (
              <div className="reg-day" key={d}>
                <b>{d}</b>
                <button type="button" role="switch" aria-checked={x.on} aria-label={`${d} open`}
                  className="reg-switch" onClick={() => setDay(d, { on: !x.on })}><i /></button>
                {x.on ? (
                  <div className="reg-times">
                    <select aria-label={`${d} opening time`} value={x.open} onChange={(e) => setDay(d, { open: e.target.value })}>
                      {TIMES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                    <span>to</span>
                    <select aria-label={`${d} closing time`} value={x.close} onChange={(e) => setDay(d, { close: e.target.value })}>
                      {TIMES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                ) : <em>Closed</em>}
              </div>
            );
          })}
          <button type="button" className="reg-small" onClick={copyMonday}>Copy Monday to all open days</button>
        </div>
      )}
    </div>
  );
}

export default function Field({ field, value, error, onChange, disabled, hint, hours }) {
  const cls = `reg-field ${field.full ? 'is-full' : ''}`;
  if (field.kind === 'hours') return <div className={cls}><Hours {...hours} /></div>;

  const id = `reg-${field.k}`;
  const label = <>{field.label}{field.req && <span className="reg-req"> *</span>}</>;
  const help = hint || field.help;
  const note = error
    ? <span className="reg-error" id={`${id}-note`}>{error}</span>
    : help && <span className="reg-help" id={`${id}-note`}>{help}</span>;

  if (field.kind === 'chips') {
    return (
      <fieldset className={cls} aria-describedby={note ? `${id}-note` : undefined}>
        <legend>{label}</legend>
        <div className="reg-chips">
          {TYPES.map((t, i) => (
            <button type="button" key={t} id={i === 0 ? id : undefined} aria-pressed={value === t} onClick={() => onChange(t)}>{t}</button>
          ))}
        </div>
        {note}
      </fieldset>
    );
  }

  const common = {
    id, value, disabled, placeholder: field.ph, autoComplete: field.auto || 'off',
    'aria-invalid': Boolean(error), 'aria-required': Boolean(field.req), 'aria-describedby': note ? `${id}-note` : undefined,
    onChange: (e) => {
      let v = e.target.value;
      if (field.num) {
        v = digits(v);
        // Paste kiya hua "+91 ..." ya "0..." hata do, phir ank kaato
        if (field.max === 10 && v.length === 12 && v.startsWith('91')) v = v.slice(2);
        if (field.max === 10 && v.length === 11 && v.startsWith('0')) v = v.slice(1);
        v = v.slice(0, field.max);
      }
      if (field.upper) v = v.toUpperCase().replace(/\s/g, '');
      onChange(v);
    },
  };

  return (
    <div className={cls}>
      <label htmlFor={id}>{label}</label>
      {field.kind === 'select' ? (
        <select {...common}>
          {field.ph && <option value="">{field.ph}</option>}
          {field.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : field.kind === 'textarea' ? (
        <textarea rows={3} maxLength={300} {...common} />
      ) : (
        // num fields mein maxLength nahi, taaki "+91 98..." paste karne par ank kat na jaayen
        <input type={field.type || 'text'} inputMode={field.mode} maxLength={field.num ? undefined : field.max || 200} {...common} />
      )}
      {note}
    </div>
  );
}
