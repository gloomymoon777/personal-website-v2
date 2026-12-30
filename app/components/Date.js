'use client';
import {useEffect, useState} from 'react';

export default function DateWidget() {
    const [now, setNow] = useState(null);

    useEffect(() => {
        const update = () => setNow(new Date());
        update();
        const timer = setInterval(update, 60000);
        return () => clearInterval(timer);
    }, []);

    if (!now) return <p className="day-name">loading..</p>;

    const dayName = now.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const monthYear = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toLowerCase();

    return (
        <>
            <span className = "day-number">{now.getDate()}</span>
            <p className="day-name">{dayName}</p>
            <p className="day-name">{monthYear}</p>
        </>
    )
}