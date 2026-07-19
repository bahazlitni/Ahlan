"use client"

import { GodRays } from "@paper-design/shaders-react"

export default function GodRayGold() {
    return (
        <div style={{
            position: 'absolute',
            inset: '0 0 0 0',
            overflow: 'hidden',
            pointerEvents: 'none',
        }}>
            <GodRays
                colorBack="#00000000"
                colors={[
                "#FFF8E155", // Warm ivory
                "#F6D67A44", // Champagne gold
                "#D4AF3755", // Metallic gold
                "#B8860B33", // Antique gold
                ]}
                colorBloom="#F5D77B"
                offsetX={0.82}
                offsetY={-1}
                intensity={0.35}
                spotty={0.30}
                midSize={14}
                midIntensity={0}
                density={0.18}
                bloom={0.55}
                speed={0.12}
                scale={2.2}
                style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                }}
            />
        </div>
    )
}