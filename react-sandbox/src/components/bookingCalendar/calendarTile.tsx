import styles from './styles/calendarTile.module.css'

type DateProps = {
    day: number,
    status: -1 | 0 | 1, // -1 - prev date, 0 - blocked / booked / unavailable, 1 - available
    price: number,
}

export default function CalendarTile({dateProps, onClick, onHover, active=false} :
    {
        dateProps: DateProps,
        active?: boolean,
        onClick?: () => void,
        onHover?: () => void
    }) {

    return (
        <div onClick={onClick} onMouseEnter={onHover} className={`${styles.calendarTile} ${active ? styles.__active : ''}`}>
            <span className={styles.dateLabel}>{dateProps.day}</span>
            <span className={styles.statusLabel} style={{
                backgroundColor: (dateProps.status) ? '#33C74C' : '#6A6C6A'}
            }></span>
            {
                dateProps.status === 1 && (
                    <span className={styles.priceLabel} >
                        {`${dateProps.price}$`}
                    </span>
                )
            }
        </div>
    )
}