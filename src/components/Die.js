import styles from "./Die.module.css";

export default function Die(props) {
    const style = {
        backgroundColor: props.info.isHeld ? "#59E391" : "white"
    }

    return (
        <button 
            className={styles.dieFace} 
            style={style} 
            onClick={props.changeDieHold}
            aria-pressed={props.isHeld}
            aria-label={`Die with value ${props.value}, 
            ${props.isHeld ? "held" : "not held"}`}
        >
            {props.info.value}
        </button>
    )
}