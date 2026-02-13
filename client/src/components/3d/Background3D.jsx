import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float, Stars } from '@react-three/drei';

function FloatingParticle({ position, color }) {
    const mesh = useRef();

    useFrame((state) => {
        mesh.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.002;
        mesh.current.rotation.x += 0.01;
        mesh.current.rotation.y += 0.01;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere ref={mesh} position={position} args={[0.2, 16, 16]}>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.1} />
            </Sphere>
        </Float>
    );
}

function Scene() {
    const particles = Array.from({ length: 50 }).map((_, i) => ({
        position: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10],
        color: Math.random() > 0.5 ? '#00f0ff' : '#ffffff'
    }));

    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            {particles.map((p, i) => (
                <FloatingParticle key={i} position={p.position} color={p.color} />
            ))}
        </>
    );
}

export default function Background3D() {
    return (
        <div className="fixed inset-0 -z-10 bg-premium-dark">
            <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
                <Scene />
            </Canvas>
        </div>
    );
}
