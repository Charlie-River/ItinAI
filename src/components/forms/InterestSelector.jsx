export default function InterestSelector({
  options,
  selected,
  onToggle
}) {
  return (
    <div className="interest-grid">
      {options.map(option => (
        <button
          key={option}
          type="button"
          className={selected.includes(option) ? "selected" : ""}
          onClick={() => onToggle(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}