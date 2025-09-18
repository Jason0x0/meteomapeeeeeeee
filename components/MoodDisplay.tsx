import React, { useState } from 'react';
import { MoodData, Silhouette as SilhouetteType } from '../types';
import ParticleSystem from './ParticleSystem';
import Silhouette from './Silhouette';

interface MoodDisplayProps {
    moodData: MoodData;
    onBack: () => void;
    isFadingOut: boolean;
}

const FactPopup: React.FC<{ fact: { text: string; x: number; y: number } | null }> = ({ fact }) => {
    if (!fact) return null;

    const style: React.CSSProperties = {
        position: 'fixed',
        top: `${fact.y}px`,
        left: `${fact.x}px`,
        transform: 'translate(-50%, -120%)', // Position above the cursor
        zIndex: 30,
    };

    return (
        <div style={style} className="p-3 bg-black bg-opacity-70 backdrop-blur-sm rounded-lg text-white text-center shadow-lg text-sm max-w-xs animate-fade-in-up-fast">
            {fact.text}
        </div>
    );
};

const MoodDisplay: React.FC<MoodDisplayProps> = ({ moodData, onBack, isFadingOut }) => {
    const { title, description, poem, weather, theme, weatherEffect, locationName, silhouettes } = moodData;
    const fontClass = theme.fontStyle === 'italic' ? 'font-serif-italic' : '';
    const [activeFact, setActiveFact] = useState<{ text: string; x: number; y: number } | null>(null);

    const handleSilhouetteClick = (event: React.MouseEvent, fact: string) => {
        setActiveFact({ text: fact, x: event.clientX, y: event.clientY });
        setTimeout(() => setActiveFact(null), 4000); // Hide fact after 4 seconds
    };

    return (
        <div 
            className={`w-screen h-screen relative overflow-hidden transition-opacity duration-500 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`} 
            style={{ background: theme.backgroundColor, color: theme.textColor }}
            onClick={() => setActiveFact(null)} // Dismiss fact by clicking anywhere
        >
            <ParticleSystem effect={weatherEffect} />
            
            <div className="absolute inset-0 z-5 pointer-events-none">
                {silhouettes && silhouettes.map((silhouette, index) => (
                    <Silhouette key={index} silhouette={silhouette} onFactClick={handleSilhouetteClick} />
                ))}
            </div>

            <FactPopup fact={activeFact} />

            <button
                onClick={onBack}
                className="absolute top-6 right-6 z-20 px-5 py-2.5 bg-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm rounded-lg transition-all text-sm font-semibold"
            >
                ← Back to Map
            </button>
            
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 z-10 pointer-events-none">
                <div className="max-w-4xl mx-auto p-6 md:p-8 bg-black bg-opacity-30 backdrop-blur-md rounded-xl border border-white border-opacity-10 shadow-2xl animate-fade-in-up">
                    <header className="mb-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{title}</h1>
                        <h2 className="text-xl md:text-2xl text-white text-opacity-80">{locationName}</h2>
                        <p className="text-md md:text-lg text-white text-opacity-70 mt-1">{weather}</p>
                    </header>
                    <main>
                         <p className={`text-lg md:text-xl leading-relaxed mb-6 ${fontClass}`}>
                            {description}
                        </p>
                        <blockquote className="border-l-4 border-white border-opacity-50 pl-6">
                            <p className="text-xl md:text-2xl whitespace-pre-line italic">
                                {poem}
                            </p>
                        </blockquote>
                    </main>
                </div>
            </div>

            <style>{`
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(40px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }

                @keyframes fade-in-up-fast {
                    0% { opacity: 0; transform: translate(-50%, -100%); }
                    100% { opacity: 1; transform: translate(-50%, -120%); }
                }
                .animate-fade-in-up-fast { animation: fade-in-up-fast 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default MoodDisplay;
