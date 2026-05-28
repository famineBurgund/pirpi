export function Input({ label, error, ...rest }) {
  return (
    <label className="ui-field">
      {label && <span className="ui-field-label">{label}</span>}
      <input className={`ui-input ${error ? 'is-error' : ''}`} {...rest} />
      {error && <span className="ui-field-error">{error}</span>}
    </label>
  )
}

export function Checkbox({ label, checked, onChange, name }) {
  return (
    <label className="ui-checkbox">
      <input type="checkbox" name={name} checked={checked} onChange={onChange} />
      <span className="ui-checkbox-mark" aria-hidden="true" />
      <span>{label}</span>
    </label>
  )
}

export function Select({ label, value, onChange, options, name }) {
  return (
    <label className="ui-field">
      {label && <span className="ui-field-label">{label}</span>}
      <select className="ui-input" value={value} onChange={onChange} name={name}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  )
}
