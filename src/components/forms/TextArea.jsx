import "../../css/TextArea.css"

export default function TextArea({
  label,
  name,
  placeholder,
  value,
  onChange
}) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>

      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}