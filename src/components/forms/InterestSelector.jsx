import "../../css/InterestSelector.css"

export default function InterestSelector({
  options,
  selected,
  onToggle
}) {
  return (
    <div className="interest-grid">
      {/* Options array created, map through these and display
          Ternary operator gives selected options the class of selected for styling
          OnClick will include the selected item in the option in the form data */}
      {options.map(option => (
        <button
          key={option}
          type="button"
          className={`interest-option ${selected.includes(option) ? "selected" : ""}`}
          onClick={() => onToggle(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}