import {useEffect, useMemo} from 'react';
import styles from './styles/calendarHeader.module.css'

import type {Dispatch} from "react";
import type {State, Action} from './calendarTypes.ts'

import ArrowButton from "../../ui/arrowButton/arrowButton.tsx";


export default function CalendarHeader({state, dispatch, months} : {state: State, dispatch: Dispatch<Action>, months: string[]}) {


    function stringCut(str: string, maxLength: number, newLength: number) : string {
        return (str.length > maxLength) ? str.slice(0, newLength) +'.' : str;
    }


    months = useMemo(() => (
        months.map(item => stringCut(item, 4, 3))
    ), []);



    useEffect(() => {
        if (!state.isMonthAnimated) return;
        dispatch({type: 'start_animation'})
    }, [state.isYearAnimated, state.isMonthAnimated]);
    return (

        <div className={styles.calendarHeader}>
            <div className={styles.periodPickerContainer}>
                <div className={styles.periodRoller}>
                    <div className={`${styles.rollerItemContainer} ${styles.monthContainer} `}>
                        {state.isMonthAnimated && (
                            <span onTransitionEnd={() => dispatch({type: 'cleaning'})} style={{
                                opacity: state.isMonthStarted ? 0 : 1,
                                transform: state.isMonthStarted ? `translateY(${-state.dir * 100}%` : 'translateY(0)'
                            }}>{months[state.prevMonth]}</span>
                        )}
                        <span key={state.curMonth} style={{
                            opacity: state.isMonthAnimated && !state.isMonthStarted ? 0 : 1,
                            transform: state.isMonthAnimated && !state.isMonthStarted ? `translateY(${state.dir * 100}%` : 'translateY(0)'
                        }}>{months[state.curMonth]}</span>
                    </div>
                    <div className={`${styles.rollerItemContainer} ${styles.yearContainer}`}>
                        {state.isYearAnimated && (
                            <span onTransitionEnd={() => dispatch({type: 'cleaning'})} style={{
                                opacity: state.isYearStarted ? 0 : 1,
                                transform: (state.isYearStarted ? `translateX(${-state.dir * 60}%)` : 'translateX(0)' )
                            }}>{state.prevYear}</span>
                        )}
                        <span key={state.curYear} style={{
                            opacity: state.isYearAnimated && !state.isYearStarted ? 0 : 1,
                            transform: state.isYearAnimated && !state.isYearStarted ? `translateX(${state.dir * 60}%)` : 'translateX(0)'
                        }}>{state.curYear}</span>
                    </div>
                </div>

                <div className={styles.arrowsContainer}>
                    <ArrowButton onClick={() => dispatch({type: 'change', dir: -1})} isLeft={true}/>
                    <ArrowButton onClick={() => dispatch({type: 'change', dir: 1})} isLeft={false}/>
                </div>
            </div>


        </div>

    )
}
