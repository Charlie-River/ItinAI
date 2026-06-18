import "../../css/PrimaryButton.css"

export default function PrimaryButton(props){

    return (
        <button
            className="primary-button"
            onClick={props.onClick}
            type={props.type}
        >
            <p>{props.text}</p>
        </button>
    )
}