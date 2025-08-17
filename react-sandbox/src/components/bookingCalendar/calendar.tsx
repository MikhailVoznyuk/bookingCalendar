import {useReducer} from "react";

import CalendarHeader from "./calendarHeader.tsx";
import CalendarBody from "./calendarBody.tsx";

import styles from './styles/calendar.module.css'

import type {State, Action} from './calendarTypes.ts'



function BookingCalendar()  {
    const months: string[] = ['January', 'February', 'March',
        'April', 'May', 'June', 'July',
        'August', 'September', 'October',
        'November', 'December'
    ];

    const initialState: State = {
        curMonth: new Date().getMonth(),
        curYear: new Date().getFullYear(),
        prevMonth: (new Date().getMonth() == 0) ? 11 : new Date().getMonth()  - 1,
        prevYear: new Date().getFullYear() - 1,
        isMonthAnimated: false,
        isYearAnimated: false,
        isMonthStarted: false,
        isYearStarted: false,
        dir: 0,
        startDate: null,
        endDate: null
    }

    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <>
            <div className={styles.bookingCalendar}>
                <CalendarHeader state={state} dispatch={dispatch} months={months}/>
                <CalendarBody state={state} dispatch={dispatch}/>
            </div>
        </>
    )
}

export default BookingCalendar


function reducer(state: State, action: Action): State{

    switch (action.type) {

        case 'cleaning':
            return {
                ...state,
                isMonthAnimated: false,
                isYearAnimated: false,
                isMonthStarted: false,
                isYearStarted: false,
                dir: 0
            }

        case 'change':
            let curMonth: number = state.curMonth;
            let curYear: number = state.curYear;
            const prevYear: number = curYear;
            const prevMonth: number = curMonth;

            let isYearAnimated: boolean = false;

            if (action.dir == 1) {
                if (curMonth == 11) {
                    curYear = curYear + 1;
                    curMonth = 0;
                    isYearAnimated = true;
                } else {
                    curMonth = curMonth + 1;
                }

            } else if (action.dir == -1) {
                if (curMonth == 0) {
                    curYear = curYear - 1;
                    curMonth = 11;
                    isYearAnimated = true;
                } else {
                    curMonth = curMonth - 1;
                }
            }

            return {
                ...state,
                curMonth,
                curYear,
                prevMonth,
                prevYear,
                isMonthAnimated: true,
                isYearAnimated,
                isMonthStarted: false,
                isYearStarted: false,
                dir: action.dir,
            }

        case 'start_animation':
            return {
                ...state,
                isMonthStarted: true,
                isYearStarted: state.isYearAnimated
            }

        case 'pickDate':
            const currentDate = new Date(state.curYear, state.curMonth, action.date);
            if (state.startDate) {
                if (currentDate < state.startDate || state.endDate) {
                    return {
                        ...state,
                        startDate: currentDate,
                        endDate: null
                    }
                } else {
                    return {
                        ...state,
                        endDate: currentDate
                    }
                }
            } else {
                return {
                    ...state,
                    startDate: currentDate
                }
            }

        case 'clear_dates':
        return {
            ...state,
            startDate: null,
            endDate: null
        }
        default:
            throw new Error('Unknown action type');
    }
}

