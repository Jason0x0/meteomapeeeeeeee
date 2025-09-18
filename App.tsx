
import React, { useState, useCallback } from 'react';
import MapComponent from './components/MapComponent';
import MoodDisplay from './components/MoodDisplay';
import { generateMoodForLocation } from './services/geminiService';
import { MoodData } from './types';
import LoadingIcon from './components/icons/LoadingIcon';

const App: React.FC = () => {
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
    const [moodData, setMoodData] = useState<MoodData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isFadingOut, setIsFadingOut] = useState(false);

    const handleLocationSelect = useCallback(async (locationName: string) => {
        setIsFadingOut(true);
        setTimeout(async () => {
            setSelectedLocation(locationName);
            setIsLoading(true);
            setError(null);
            setMoodData(null);
            try {
                const data = await generateMoodForLocation(locationName);
                setMoodData(data);
            } catch (err) {
                setError('Failed to generate a mood. Please try another location.');
                console.error(err);
            } finally {
                setIsLoading(false);
                setIsFadingOut(false);
            }
        }, 500); // Wait for fade-out transition
    }, []);

    const handleBackToMap = useCallback(() => {
        setIsFadingOut(true);
        setTimeout(() => {
            setSelectedLocation(null);
            setMoodData(null);
            setError(null);
            setIsFadingOut(false);
        }, 500);
    }, []);
    
    return (
        <main className="h-screen w-screen bg-gray-900 text-white overflow-hidden">
            {isLoading && (
                <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col items-center justify-center z-50 transition-opacity duration-500">
                    <LoadingIcon />
                    <p className="mt-4 text-lg">Generating mood for {selectedLocation}...</p>
                </div>
            )}
            
            {error && (
                 <div className="absolute inset-0 bg-gray-900 bg-opacity-90 flex flex-col items-center justify-center z-50 p-8 text-center">
                    <p className="text-xl text-red-400 mb-4">{error}</p>
                    <button 
                        onClick={handleBackToMap}
                        className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
                    >
                        Back to Map
                    </button>
                </div>
            )}
            
            {!selectedLocation && !moodData && (
                <div className={`transition-opacity duration-500 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}>
                    <MapComponent onLocationSelect={handleLocationSelect} />
                </div>
            )}
            
            {moodData && !isLoading && (
                 <MoodDisplay moodData={moodData} onBack={handleBackToMap} isFadingOut={isFadingOut} />
            )}
        </main>
    );
};

export default App;
