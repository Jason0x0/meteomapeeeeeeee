export type WeatherEffect = 'rain' | 'snow' | 'sun_rays' | 'clouds' | 'stars' | 'none';

export interface Theme {
    backgroundColor: string;
    textColor: string;
    fontStyle: 'normal' | 'italic';
}

export interface Silhouette {
    svg: string; // The raw SVG code for the silhouette
    position: {
        bottom: string;
        left?: string;
        right?: string;
        transform: string;
        width: string;
    };
    animation: string; // The CSS animation property value (e.g., 'walk 10s linear infinite')
    keyframes: string; // The full @keyframes CSS rule
    fact: string; // A short, interesting fact that appears on click
    type?: 'human' | 'elemental' | 'landmark' | 'fauna'; // Category of the silhouette
}

export interface MoodData {
    locationName: string;
    weather: string;
    title: string;
    description: string;
    poem: string;
    theme: Theme;
    weatherEffect: WeatherEffect;
    silhouettes?: Silhouette[];
}
