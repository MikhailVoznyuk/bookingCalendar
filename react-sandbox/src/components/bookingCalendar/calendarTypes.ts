type Dir = -1 | 0 | 1;

type State = {
    curMonth: number;
    curYear: number;
    prevMonth: number;
    prevYear: number;
    isMonthAnimated: boolean;
    isYearAnimated: boolean;
    isMonthStarted: boolean;
    isYearStarted: boolean;
    dir: Dir;
    startDate: Date | null;
    endDate: Date | null
}

type Action = {type: 'cleaning'}
    | {type: 'change', dir: Dir}
    | {type: 'start_animation'}
    | {type: 'pickDate', date: number}
    | {type: 'clear_dates'}

export type {State, Action, Dir}