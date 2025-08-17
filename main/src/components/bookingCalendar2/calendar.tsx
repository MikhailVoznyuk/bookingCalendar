import {useState, useEffect, useRef} from "react";
import styles from './styles/calendar.module.css'

import ArrowButton from "../../ui/arrowButton/arrowButton.tsx";

export default function Calendar(props) {
    function nextYear() {
        setIsAnimating(true);
        setIsStarted(false);
        setPrevYear(year);
        setYear(year + 1);

    }
    function clear() {
        setIsAnimating(false);
        setIsStarted(false)
    }

    const [year, setYear] = useState(2025);
    const [dir, setDir] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isStarted, setIsStarted] = useState(false);
    const [prevYear, setPrevYear] = useState(0);
    const currentRef = useRef<HTMLSpanElement | null>(null);
    useEffect(() => {
        if (!isAnimating) return;
        setIsStarted(true);
    }, [isAnimating]);
    return (
        <div className={styles.calendar}>
            <div className={styles.calendarHeader}>
                <ArrowButton isLeft={true} onClick={() => {}}></ArrowButton>
                <ArrowButton onClick={nextYear}></ArrowButton>
            </div>
            <div className={styles.calendarBody}>
                <div className={`${styles.sliderContainer} ${styles.yearContainer}`}>
                    {isAnimating && (
                        <span onTransitionEnd={clear} style={{
                            transform: isStarted ? 'translateY(-10px)' : 'translateY(0px)',
                            opacity: isStarted ? 0 : 1
                        }}>{prevYear}</span>
                    )
                    }
                    <span key={year}  ref={currentRef} style={{
                        transform: isAnimating && !isStarted ?  'translateY(10px)' : 'translateY(0px)' ,
                        opacity: isAnimating && !isStarted ? 0 : 1,
                        transition: 'transform .25s ease, opacity .25s ease',
                    }}>{year}</span>


                </div>
            </div>
        </div>
    )
}