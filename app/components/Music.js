
'use client';
import {useEffect, useRef, useState } from 'react';

const playlist = [
    {title: 'OMG - New Jeans', file: 'omg.mp3'},
    {title: 'Attention - New Jeans', file: 'attention.mp3'},
    {title: 'All I Did Was Dream of You - beabadoobee feat. The Marías', file: 'allididwasdreamofyou.mp3'},
    {title: 'Not Cute Anymore - ILLIT', file: 'notcuteanymore.mp3'},
    {title: 'Get Up - New Jeans', file: 'getup.mp3'},
    {title: 'How Sweet - New Jeans', file: 'howsweet.mp3'},
    {title: 'Ditto - New Jeans', file: 'ditto.mp3'}
]

export default function MusicPlayer() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [autoplay, setAutoplay] = useState(false);
    const [index, setIndex] = useState(null);

    useEffect(() => {
        setIndex(Math.floor(Math.random() * playlist.length));
    }, [])

    useEffect(() => {
        if (autoplay) audioRef.current.play().catch(() => setPlaying(false));
    }, [index, autoplay]);

    const track = index === null ? null : playlist[index];

    function skip(step) {
        setAutoplay(true);
        setIndex((i) => (i + step + playlist.length) % playlist.length);
    }

    function toggle() {
        const audio = audioRef.current;
        if (audio.paused) audio.play().catch(() => setPlaying(false));
        else audio.pause();
        
    }
    return (
        <>
            <div className = "song-info">
                <p id="track-title">{track ? track.title : 'song title'}</p>
            </div>
            <div className = "music-controls">
                <button id="prev-button" onClick={() => skip(-1)}>⏮</button>
                <button id="play-button" onClick={toggle}>{playing ? '⏸' : '▶'}</button>
                <button id="next-button" onClick={() => skip(1)}>⏭</button>
            </div>

            <audio 
                ref={audioRef}
                src={track ? `/music/${track.file}` : undefined}
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => skip(1)}
            />
        </>
    );
}