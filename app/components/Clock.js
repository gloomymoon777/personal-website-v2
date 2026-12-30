
'use client';
import {useEffect, useState} from 'react';

export default function Clock() {
    const [time, setTime] = useState('--:--');
    useEffect(() => {
        const update = () => 
            setTime(new Date().toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'}).toLowerCase());
        update();
        const timer = setInterval(update, 1000);
        return () => clearInterval(timer);
    }, []);

    return <p id="local-time">{time}</p>;
}