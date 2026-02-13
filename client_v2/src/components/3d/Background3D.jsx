import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

function StarField(props) {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(6000), { radius: 1.5 }));

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#00f0ff"
                    size={0.0025}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.9}
                />
            </Points>
        </group>
    );
}

function PurpleCloud(props) {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(2000), { radius: 1.2 }));

    useFrame((state, delta) => {
        ref.current.rotation.y += delta / 25;
        ref.current.rotation.z += delta / 30;
    });

    return (
        <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
            <PointMaterial
                transparent
                color="#a855f7"
                size={0.003}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.4}
            />
        </Points>
    );
}

export default function Background3D() {
    return (
        <div className="fixed inset-0 z-[-1]" style={{ background: 'linear-gradient(135deg, #060b18 0%, #0c1a3a 35%, #12082a 65%, #060b18 100%)' }}>
            {/* Animated nebula blobs */}
            <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] rounded-full bg-cyan-500/8 blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
            <div className="absolute bottom-[5%] right-[10%] w-[45%] h-[45%] rounded-full bg-purple-600/10 blur-[150px] animate-pulse" style={{ animationDuration: '12s' }} />
            <div className="absolute top-[50%] left-[40%] w-[30%] h-[30%] rounded-full bg-blue-600/5 blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />

            <Canvas camera={{ position: [0, 0, 1] }}>
                <StarField />
                <PurpleCloud />
            </Canvas>
        </div>
    );
}
