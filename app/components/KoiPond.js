
'use client';
import {useEffect, useRef } from 'react';
import {usePathname } from 'next/navigation';

const PAGES = ['/', '/log', '/notes-app', '/other']

export default function KoiPond() {
    const ref = useRef(null);
    const muted = PAGES.includes(usePathname());

    useEffect(() => {
        let stop, gone = false;
        const start = () => {
            if (!gone) stop = window.startPond(ref.current,muted); };

            if (window.startPond) start();
            else {
                const script = document.createElement('script');
                script.src = '/pond.js';
                script.onload = start;
                document.body.appendChild(script);
            }

            return() => { gone = true; stop?.(); };
    }, [muted]);

    return (
        <canvas ref={ref} aria-hidden="true" style = {{position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents:'none'}}
        />
    );


}