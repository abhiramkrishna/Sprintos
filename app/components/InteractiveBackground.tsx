"use client";

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertSrc = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
`;

const fragSrc = `
precision highp float;
uniform float u_time;
uniform vec2  u_mouse;   // -1..1 NDC, smoothed
uniform vec2  u_res;     // canvas px
varying vec2  vUv;

void main() {
    float aspect = u_res.x / u_res.y;
    vec2 uv = vec2(vUv.x * aspect, vUv.y);

    float cols = 55.0;
    float cellSz = aspect / cols;
    vec2  cellUV = uv / cellSz;
    vec2  cellId = floor(cellUV);
    vec2  cell   = fract(cellUV) - 0.5;

    vec2 centre = (cellId + 0.5) * cellSz;

    vec2 mouseUV = vec2((u_mouse.x * 0.5 + 0.5) * aspect, u_mouse.y * 0.5 + 0.5);
    float dMouse = length(centre - mouseUV);

    float freq  = 38.0;
    float speed = 4.2;
    float wave  = sin(dMouse * freq - u_time * speed);
    float fade  = exp(-dMouse * 3.8);
    float ripple = wave * fade;

    float breath = sin(u_time * 0.55 + cellId.x * 0.18 + cellId.y * 0.22) * 0.5 + 0.5;

    float baseR = 0.13;
    float r = baseR + breath * 0.04 + ripple * 0.13;
    r = clamp(r, 0.03, 0.30);

    float dist   = length(cell);
    float dotMask = 1.0 - smoothstep(r - 0.015, r + 0.015, dist);

    float ci = mod(cellId.x * 3.0 + cellId.y * 7.0, 4.0);
    vec3 tint;
    if      (ci < 1.0) tint = vec3(0.18, 0.62, 0.85); // #2D9ED8 blue
    else if (ci < 2.0) tint = vec3(0.55, 0.36, 0.97); // #8b5cf6 purple
    else if (ci < 3.0) tint = vec3(0.98, 0.45, 0.09); // #f97316 orange
    else               tint = vec3(0.06, 0.73, 0.51); // #10b981 teal

    float visibility = 0.10 + breath * 0.04 + max(0.0, ripple) * fade * 0.35;
    visibility = clamp(visibility, 0.0, 0.55);

    vec3 color = tint * 0.55 + vec3(0.42);
    float alpha = dotMask * visibility;

    gl_FragColor = vec4(color, alpha);
}
`;

function ShaderPlane() {
    const materialRef = useRef<THREE.ShaderMaterial>(null);
    const { size, pointer } = useThree();
    const currentMouse = useRef(new THREE.Vector2(0, 0));

    const uniforms = useMemo(() => ({
        u_time: { value: 0 },
        u_mouse: { value: new THREE.Vector2() },
        u_res: { value: new THREE.Vector2(size.width, size.height) }
    }), [size]);

    useFrame((state, delta) => {
        if (!materialRef.current) return;
        
        // Smooth lerp mouse
        currentMouse.current.x += (pointer.x - currentMouse.current.x) * 0.04;
        currentMouse.current.y += (pointer.y - currentMouse.current.y) * 0.04;

        materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
        materialRef.current.uniforms.u_mouse.value.copy(currentMouse.current);
        materialRef.current.uniforms.u_res.value.set(size.width, size.height);
    });

    return (
        <mesh>
            <planeGeometry args={[2, 2]} />
            <shaderMaterial
                ref={materialRef}
                vertexShader={vertSrc}
                fragmentShader={fragSrc}
                uniforms={uniforms}
                depthWrite={false}
                transparent={true}
            />
        </mesh>
    );
}

export default function InteractiveBackground() {
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
        setMounted(true);
    }, []);

    // Disable heavy WebGL shader loop on Mobile Phones for performance, exactly like the original implementation
    if (!mounted || (typeof window !== 'undefined' && window.innerWidth < 768)) {
        return null;
    }

    return (
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
            <Canvas orthographic camera={{ position: [0, 0, 1], left: -1, right: 1, top: 1, bottom: -1, near: 0, far: 2 }}>
                <ShaderPlane />
            </Canvas>
        </div>
    );
}
