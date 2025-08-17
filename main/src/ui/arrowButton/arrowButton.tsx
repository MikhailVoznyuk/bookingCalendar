import styles from './arrowButton.module.css'

interface ArrowButtonProps {
    onClick: () => void;
    isLeft?: boolean;
}

export default function ArrowButton({onClick, isLeft = false} :
    ArrowButtonProps) {
    return (
        <button className={styles.arrowBtn} style={isLeft ? {transform: 'rotate(180deg)'} : {}} onClick={onClick} >
            <div className={styles.arrowsContainer}>
                <span className={styles.arrowTail}></span>
                <span style={{rotate: '45deg', top: '9.5px', left: '9px'}}></span>
                <span style={{rotate: '-45deg', top: '17.5px', left: '9px'}}></span>
            </div>

        </button>
    )
}