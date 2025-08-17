import {useState} from 'react'

import type {ReactNode, CSSProperties, TouchEvent} from "react";



export default function HorizontalSwiper({onSwipe, className='', style={}, threshold=40, children} : SwiperProps) {
    const [touchStart, setTouchStart] = useState<TouchState>(null);
    const [touchEnd, setTouchEnd] = useState<TouchState>(null);

    const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    }

    const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
        setTouchEnd(e.targetTouches[0].clientX);
    }

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeft = distance >= threshold;
        const isRight = -distance >= threshold;
        if (isLeft) {
            onSwipe(1);
        } else if (isRight) {
            onSwipe(-1)
        }
    }

    return (
        <div className={className}
             style={{...style, touchAction: 'none'}} onTouchStart={onTouchStart}
             onTouchMove={onTouchMove}
             onTouchEnd={onTouchEnd}
        >
            {children}
        </div>
    )
}

type SwiperProps = {
    onSwipe: (dir: 1 | -1) => void,
    className?: string,
    threshold?: number,
    style?: CSSProperties,
    children: ReactNode
}

type TouchState = number | null;