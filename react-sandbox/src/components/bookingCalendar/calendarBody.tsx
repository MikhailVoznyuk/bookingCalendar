import {useEffect, useState} from "react";

import CalendarTile from "./calendarTile.tsx";
import HorizontalSwiper from "../swipers/horizontalSwiper.tsx";
import styles from './styles/calendarBody.module.css'

import getMonthLength from "../../utils/getMonthLength.ts";

import  {type Dispatch} from "react";
import type {State, Action} from './calendarTypes.ts'
import type {ReactElement} from "react";

export default function CalendarBody({state, dispatch} : {
    state: State,
    dispatch: Dispatch<Action>
}) {

    const constructMonth = (month: number, year: number): Array<ReactElement> => {

        const monthLength = getMonthLength(month, year);
        const monthTiles: Array<ReactElement> = [];

        for (let i = 1; i <= monthLength; i++) {
            const curDate = new Date(state.curYear, state.curMonth, i);

            const dateSelected: boolean = (
                    state.startDate != null
                    && state.startDate.getTime() == curDate.getTime()
                ) ||
                (
                    state.startDate != null
                    && state.startDate <= curDate
                    && state.endDate != null
                    && state.endDate >= curDate
                )

            const datePreSelected: boolean = (
                state.startDate != null
                && state.endDate == null
                && hoverDay != null
                && hoverDay >= state.startDate.getDate()
                && curDate.getDate() <= hoverDay
                && curDate.getDate() >= state.startDate.getDate()

            )

            monthTiles.push (
                <CalendarTile active={dateSelected || datePreSelected}  key={i} dateProps={{day: i, status: 1, price: 330}}
                      onClick={() => {
                          dispatch({type: 'pickDate', date: i})
                          setHoverDay(null);
                      }}
                      onHover={() => setHoverDay(i)}
                />
            )
        }

        return  monthTiles;
    }

    const swipeMonths = (dir: -1 | 1) => {
        dispatch({
            type: 'change',
            dir
        });

    }

    const [hoverDay, setHoverDay] = useState<number | null>(null)

    useEffect(
        () => {
            if (!state.isMonthAnimated) return;
            dispatch({type: 'start_animation'})
        },
        [state.isMonthAnimated]
    );

    const days: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return (
        <HorizontalSwiper
            onSwipe={(dir: 1 | -1) => swipeMonths(dir)}
            className={styles.calendarBody}
            threshold={30}
        >
            <div className={styles.rollerContainer} onMouseLeave={() => {
                setHoverDay(null);
                if (!state.endDate) {
                    dispatch({type: 'clear_dates'})
            }}}>
                {
                    state.isMonthAnimated && (
                        <div className={styles.rollerItem} style={{
                            transform: (state.isMonthStarted) ? `translateX(${-state.dir * 100}%)` : 'translateX(0)',
                            opacity: (state.isMonthStarted) ? 0 : 1
                        }}>
                            <div className={styles.weekDaysContainer}>
                                {days.map((day, i) =>
                                    <span key={i}>{day}</span>
                                )}
                            </div>
                            <div className={styles.tilesContainer}>
                                {constructMonth(state.prevMonth, state.prevYear)}
                            </div>
                        </div>
                    )
                }
                <div key={state.curMonth} className={styles.rollerItem} style={{
                    transform: (state.isMonthAnimated && !state.isMonthStarted) ? `translateX(${state.dir * 100}%)` : 'translateX(0)',
                    opacity: (state.isMonthAnimated && !state.isMonthStarted) ? 0 : 1
                }}>
                    <div className={styles.weekDaysContainer}>
                        {days.map((day, i) =>
                            <span key={i}>{day}</span>
                        )}
                    </div>
                    <div className={styles.tilesContainer}>
                        {constructMonth(state.curMonth, state.curYear)}
                    </div>
                </div>

            </div>
        </HorizontalSwiper>
    )
}