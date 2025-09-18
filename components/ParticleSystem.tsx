import React from 'react';
import { WeatherEffect } from '../types';

interface ParticleSystemProps {
    effect: WeatherEffect;
}

const Particle: React.FC<{ style: React.CSSProperties, className: string }> = ({ style, className }) => (
    <div className={className} style={style}></div>
);

const ParticleSystem: React.FC<ParticleSystemProps> = ({ effect }) => {
    if (effect === 'none') return null;

    let particles: React.ReactNode[] = [];
    let styles = '';

    switch (effect) {
        case 'rain':
            styles = `
                .particle-rain {
                    position: absolute;
                    width: 1px;
                    height: 50px;
                    background: linear-gradient(to bottom, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.4));
                    animation: fall 1s linear infinite;
                }
                @keyframes fall {
                    to { transform: translateY(100vh); }
                }
            `;
            for (let i = 0; i < 100; i++) {
                particles.push(
                    <Particle key={i} className="particle-rain" style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${0.5 + Math.random() * 0.5}s`,
                    }} />
                );
            }
            break;

        case 'snow':
            styles = `
                .particle-snow {
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background: rgba(255, 255, 255, 0.8);
                    border-radius: 50%;
                    animation: snowfall 10s linear infinite;
                }
                @keyframes snowfall {
                    0% { transform: translateY(-10vh) translateX(0); }
                    100% { transform: translateY(110vh) translateX(10vw); }
                }
            `;
            for (let i = 0; i < 100; i++) {
                particles.push(
                    <Particle key={i} className="particle-snow" style={{
                        left: `${Math.random() * 100}%`,
                        opacity: Math.random(),
                        width: `${Math.random() * 5 + 2}px`,
                        height: `${Math.random() * 5 + 2}px`,
                        animationDelay: `${Math.random() * 10}s`,
                        animationDuration: `${5 + Math.random() * 10}s`,
                    }} />
                );
            }
            break;

        case 'stars':
            styles = `
                .particle-star {
                    position: absolute;
                    width: 2px;
                    height: 2px;
                    background: white;
                    border-radius: 50%;
                    animation: twinkle 1.5s infinite alternate;
                }
                @keyframes twinkle {
                    from { opacity: 0.2; }
                    to { opacity: 1; }
                }
            `;
            for (let i = 0; i < 150; i++) {
                particles.push(
                    <Particle key={i} className="particle-star" style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 2 + 1}px`,
                        height: `${Math.random() * 2 + 1}px`,
                        animationDelay: `${Math.random() * 1.5}s`,
                    }} />
                );
            }
            break;
        
        case 'clouds':
            styles = `
                .particle-cloud {
                    position: absolute;
                    width: 200px;
                    height: 60px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 100px;
                    filter: blur(8px);
                    animation: drift 60s linear infinite;
                }
        
                .particle-cloud:before, .particle-cloud:after {
                    content: '';
                    position: absolute;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 50%;
                }
        
                .particle-cloud:before {
                    width: 100px;
                    height: 100px;
                    top: -50px;
                    left: 20px;
                }
        
                .particle-cloud:after {
                    width: 120px;
                    height: 120px;
                    top: -60px;
                    right: 20px;
                }
        
                @keyframes drift {
                    from { transform: translateX(-250px) scale(var(--cloud-scale)); }
                    to { transform: translateX(110vw) scale(var(--cloud-scale)); }
                }
            `;
            for (let i = 0; i < 7; i++) {
                const scale = 0.6 + Math.random() * 0.8;
                particles.push(
                    <Particle key={i} className="particle-cloud" style={{
                        top: `${5 + Math.random() * 30}%`,
                        // Using a CSS variable for scale to use it inside the keyframe
                        ['--cloud-scale' as any]: scale,
                        animationDelay: `${Math.random() * -60}s`, // Start some off-screen
                        animationDuration: `${40 + Math.random() * 40}s`,
                    }} />
                );
            }
            break;

        case 'sun_rays':
             styles = `
                .particle-sunray {
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: radial-gradient(circle, rgba(255,255,224,0.2) 0%, rgba(255,255,224,0) 60%);
                    animation: pulse 8s ease-in-out infinite;
                }
                 @keyframes pulse {
                    0% { transform: scale(1); opacity: 0.3; }
                    50% { transform: scale(1.1); opacity: 0.5; }
                    100% { transform: scale(1); opacity: 0.3; }
                }
             `;
             particles.push(<Particle key="sun" className="particle-sunray" style={{}} />);
             break;
    }

    return (
        <div className="absolute inset-0 pointer-events-none z-0">
            <style>{styles}</style>
            {particles}
        </div>
    );
};

export default ParticleSystem;