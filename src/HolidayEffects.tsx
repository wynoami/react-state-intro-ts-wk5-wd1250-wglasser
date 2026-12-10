import type { CSSProperties } from "react";

const FLAKE_COUNT = 40;

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 4 + Math.random() * 6,
    duration: 8 + Math.random() * 10,
    delay: -Math.random() * 18,
    drift: Math.random() * 60 - 30,
}));

export default function HolidayEffects() {
    return (
        <div className="holiday-effects" aria-hidden="true">
            {flakes.map((flake) => (
                <span
                    key={flake.id}
                    className="snowflake"
                    style={
                        {
                            left:`${flake.left}%`,
                            width:`${flake.size}px`,
                            height:`${flake.size}px`,
                            animationDuration:`${flake.duration}s`,
                            animationDelay:`${flake.delay}s`,
                            "--drift": `${flake.drift}px`,
                        } as CSSProperties
                    }
                />
            ))}
        </div>
    );
}