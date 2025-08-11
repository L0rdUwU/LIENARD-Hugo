import { useRef, useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faForward, faBackward } from '@fortawesome/free-solid-svg-icons';

const musiques = [
    { titre: 'Atonement', fichier: '/music/Atonement.mp3' },
    { titre: 'Halo MCC Theme', fichier: '/music/Halo MCC Theme.mp3' },
    { titre: 'I Really Want to Stay at Your House', fichier: '/music/I Really Want to Stay at your House.mp3' },
    { titre: 'Let You Down', fichier: '/music/Let You Down.mp3' },
];

export default function AudioPlayer() {
    const audioRef = useRef(null);
    const [index, setIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.05); /* Définir le volume de base */
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const audio = new Audio(musiques[index].fichier);
        audio.volume = volume;
        audioRef.current = audio;

        const updateProgress = () => {
            setProgress(audio.currentTime);
            setDuration(audio.duration || 0);
        };

        if (isPlaying) {
            audio.play().catch(console.error);
        }

        audio.addEventListener('ended', handleNext);
        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', updateProgress);

        return () => {
            audio.pause();
            audio.removeEventListener('ended', handleNext);
            audio.removeEventListener('timeupdate', updateProgress);
            audio.removeEventListener('loadedmetadata', updateProgress);
        };
    }, [index]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const handlePlayPause = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().catch(console.error);
            setIsPlaying(true);
        }
    };

    const handleNext = () => {
        setIndex((prev) => (prev + 1) % musiques.length);
        setIsPlaying(true);
    };

    const handlePrev = () => {
        setIndex((prev) => (prev - 1 + musiques.length) % musiques.length);
        setIsPlaying(true);
    };

    const handleSeek = (e) => {
        const newTime = parseFloat(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = newTime;
            setProgress(newTime);
        }
    };

    const formatTime = (seconds) => {
        if (isNaN(seconds)) return '0:00';
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${min}:${sec}`;
    };

    return (
        <div className="audio-box" style={{
            position: 'fixed',
            top: '60px',
            right: '20px',
            background: '#222',
            color: '#fff',
            padding: '12px',
            borderRadius: '8px',
            zIndex: 1000,
            width: '280px',
            fontSize: '14px',
        }}>
            <div className="audio-title" style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                {musiques[index].titre}
            </div>

            <div className="audio-controls" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <button onClick={handlePrev}>
                    <FontAwesomeIcon icon={faBackward} />
                </button>

                <button onClick={handlePlayPause}>
                    <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
                </button>

                <button onClick={handleNext}>
                    <FontAwesomeIcon icon={faForward} />
                </button>
            </div>

            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '4px' }}>
                <span>{formatTime(progress)}</span>
                <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={progress}
                    onChange={handleSeek}
                    style={{ flex: 1 }}
                />
                <span>{formatTime(duration)}</span>
            </div>

            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                style={{ width: '100%' }}
            />
        </div>
    );
}
