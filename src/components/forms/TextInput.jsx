import "../../css/TextInput.css"

export default function TextInput({
  label,
  name,
  placeholder,
  value,
  onChange,
  type = "text"
}) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}