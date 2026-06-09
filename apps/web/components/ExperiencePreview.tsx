"use client";

import { Environment, Float, Html, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ExperiencePlan } from "@bob/shared";
import { useMemo, useRef } from "react";
import type { Group } from "three";

type ExperiencePreviewProps = {
  plan: ExperiencePlan;
};

function CinematicObject({ plan }: ExperiencePreviewProps) {
  const groupRef = useRef<Group>(null);
  const color = plan.designSystem.palette.accent;
  const secondary = plan.designSystem.palette.secondary;

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) {
      return;
    }

    const time = clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.28 + pointer.x * 0.18;
    groupRef.current.rotation.x = Math.sin(time * 0.42) * 0.16 + pointer.y * 0.12;
  });

  return (
    <Float speed={1.35} rotationIntensity={0.38} floatIntensity={0.62}>
      <group ref={groupRef}>
        <mesh castShadow receiveShadow>
          <torusKnotGeometry args={[1.18, 0.28, 180, 18]} />
          <meshStandardMaterial color={color} metalness={0.58} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, -0.08]} scale={[2.3, 2.3, 0.18]}>
          <sphereGeometry args={[1, 48, 24]} />
          <meshStandardMaterial color={secondary} transparent opacity={0.18} roughness={0.75} />
        </mesh>
        <mesh position={[1.55, -0.9, 0.1]} scale={0.32}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={plan.designSystem.palette.highlight} roughness={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

function SceneLabels({ plan }: ExperiencePreviewProps) {
  return (
    <Html position={[-2.4, -1.6, 0]} transform>
      <div className="status-pill">
        <span className="status-dot" />
        {plan.scenePlan.preset}
      </div>
    </Html>
  );
}

export function ExperiencePreview({ plan }: ExperiencePreviewProps) {
  const beats = useMemo(() => plan.blueprint.sections.slice(0, 3), [plan.blueprint.sections]);

  return (
    <main className="stage" aria-label="Generated cinematic preview">
      <Canvas shadows dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0.25, 5.2]} fov={42} />
        <ambientLight intensity={0.95} />
        <directionalLight castShadow position={[3.8, 4.2, 4.5]} intensity={2.2} />
        <pointLight position={[-3.2, -1.4, 2.6]} intensity={1.8} color={plan.designSystem.palette.highlight} />
        <CinematicObject plan={plan} />
        <SceneLabels plan={plan} />
        <Environment preset="city" />
      </Canvas>
      <div className="stage-overlay">
        <div className="preview-top">
          <div>
            <p className="eyebrow">{plan.brief.industry}</p>
            <h1 className="preview-title">{plan.brief.headline}</h1>
            <p className="preview-copy">{plan.brief.promise}</p>
          </div>
        </div>
        <div className="preview-beats">
          {beats.map((beat) => (
            <div className="beat" key={beat.id}>
              <strong>{beat.title}</strong>
              <span>{beat.interaction}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

