import React from 'react';
import { Silhouette as SilhouetteType } from '../types';

interface SilhouetteProps {
    silhouette: SilhouetteType;
    onFactClick: (event: React.MouseEvent, fact: string) => void;
}

const Silhouette: React.FC<SilhouetteProps> = ({ silhouette, onFactClick }) => {
    // Robust validation to prevent crashes if API data is incomplete
    if (
        !silhouette ||
        !silhouette.svg ||
        !silhouette.position ||
        !silhouette.animation ||
        !silhouette.keyframes ||
        !silhouette.fact
    ) {
        console.warn("Skipping render of malformed silhouette data:", silhouette);
        return null;
    }

    const { svg, position, animation, keyframes, fact } = silhouette;
    const animationName = animation.split(' ')[0];

    // Decode the SVG string in case it's URL-encoded
    const decodedSvg = decodeURIComponent(svg);

    const style: React.CSSProperties = {
        position: 'absolute',
        ...position,
        animation,
        willChange: 'transform, opacity', // Performance optimization
    };

    return (
        <>
            <style>
                {/* 
                  Inject keyframes dynamically.
                  Replace the placeholder name in the animation rule with the actual one from the CSS.
                */}
                {keyframes.replace(/@keyframes\s+\w+/, `@keyframes ${animationName}`)}
            </style>
            <button
                style={style}
                onClick={(e) => {
                    e.stopPropagation(); // Prevent dismissing the fact popup immediately
                    onFactClick(e, fact);
                }}
                className="pointer-events-auto cursor-pointer transition-transform duration-300 hover:scale-105 focus:scale-105 outline-none"
                aria-label={`Interactive silhouette: ${fact}`}
                dangerouslySetInnerHTML={{ __html: decodedSvg }}
            />
        </>
    );
};

export default Silhouette;
