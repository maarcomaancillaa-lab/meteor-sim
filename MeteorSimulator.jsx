import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// Default export component
export default function MeteorSimulator() {
  // UI state
  const [type, setType] = useState("meteorito"); // 'meteorito' or 'asteroide'
  const [density, setDensity] = useState(3000); // kg/m^3
  const [diameter, setDiameter] = useState(20); // meters
  const [angle, setAngle] = useState(45); // degrees
  const [speed, setSpeed] = useState(12); // km/s
  const [playing, setPlaying] = useState(true);

  // Derived visual params
  const normalizedDensity = Math.max(0.1, density / 8000);

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-gray-900 text-white">
      {/* Left: Controls */}
      <div className="w-full md:w-96 p-4 bg-gray-800/70 backdrop-blur-sm">
        <h1 className="text-2xl font-bold mb-3">Simulador Meteorito / Asteroide</h1>
        <p className="text-sm text-gray-300 mb-4">
          Ahora el meteorito se mantiene fijo en la vista con una estela
          discreta y minimalista.
        </p>

        <label className="block mb-2">Tipo</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-2 mb-4 bg-gray-700 rounded"
        >
          <option value="meteorito">Meteorito (rocoso, irregular)</option>
          <option value="asteroide">Asteroide (más grande, rugoso)</option>
        </select>

        <SliderWithNumber
          label="Densidad (kg/m³)"
          min={500}
          max={8000}
          step={10}
          value={density}
          onChange={setDensity}
        />

        <SliderWithNumber
          label="Diámetro (m)"
          min={0.5}
          max={200}
          step={0.1}
          value={diameter}
          onChange={setDiameter}
        />

        <SliderWithNumber
          label="Ángulo (°)"
          min={0}
          max={90}
          step={1}
          value={angle}
          onChange={setAngle}
        />

        <SliderWithNumber
          label="Velocidad (km/s)"
          min={1}
          max={72}
          step={0.1}
          value={speed}
          onChange={setSpeed}
        />

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setPlaying(!playing)}
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500"
          >
            {playing ? "Pausar rotación" : "Reanudar rotación"}
          </button>
          <button
            onClick={() => {
              // reset defaults
              setType("meteorito");
              setDensity(3000);
              setDiameter(20);
              setAngle(45);
              setSpeed(12);
            }}
            className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Right: 3D Canvas */}
      <div className="flex-1 relative h-[60vh] md:h-screen">
        <Canvas
          camera={{ position: [0, 2, 20], fov: 50, near: 0.1, far: 1000 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 7]} intensity={1} />

          <Scene
            type={type}
            density={normalizedDensity}
            diameter={diameter}
            speed={speed}
            playing={playing}
          />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minPolarAngle={Math.PI / 2} // bloquea movimiento vertical
            maxPolarAngle={Math.PI / 2}
            minDistance={5}
            maxDistance={400}
          />
          <Stars radius={300} depth={200} count={5000} factor={4} fade speed={0.5} />
        </Canvas>
      </div>
    </div>
  );
}

// ========== Scene component (3D) ==========
function Scene({ type, density, diameter, speed, playing }) {
  return (
    <group>
      <Ground />
      <ImpactingBody
        type={type}
        density={density}
        diameter={diameter}
        speed={speed}
        playing={playing}
      />
      <Sun />
    </group>
  );
}

// Ground plane
function Ground() {
  return (
    <mesh position={[0, -2, 0]}>
      <boxGeometry args={[500, 10, 500]} />
      <meshStandardMaterial color="#0b3d0b" />
    </mesh>
  );
}

// Meteorito fijo con estela discreta
function ImpactingBody({ type, density, diameter, speed, playing }) {
  const ref = useRef();

  // irregularidad / distorsión
  const baseDistort = type === "meteorito" ? 0.6 : 0.35;
  const deform = baseDistort * (1 - density * 0.6);

  // color
  const color = type === "meteorito" ? "#7b4f3a" : "#6b6b6b";

  // escala
  const scale = Math.max(0.1, diameter / 10);

  // brillo progresivo según velocidad
  const glow = Math.min(1, speed / 72);
  const emissiveColor = glow < 0.5 ? "#ff6600" : "#ffff66";
  const emissiveIntensity = 0.2 + glow * 2.0;

  // rotación y vibración
  useFrame((state, delta) => {
    if (!ref.current) return;
    if (playing) {
      ref.current.rotation.y += delta * (0.2 + speed * 0.01);
      ref.current.rotation.x += delta * (0.1 + speed * 0.005);
      ref.current.position.y =
        Math.sin(state.clock.elapsedTime * (1 + speed * 0.1)) * 0.1;
    }
  });

  return (
    <group>
      {/* Meteorito */}
      <mesh ref={ref} position={[0, 0, 0]} scale={[scale, scale, scale]}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.9}
          metalness={0.1}
          distort={Math.max(0, deform)}
          speed={0.5}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Estela minimalista */}
      <Trail parentRef={ref} scale={scale} />
    </group>
  );
}

// Estela discreta
function Trail({ parentRef, scale }) {
  const refs = useRef([]);

  useFrame(() => {
    if (!parentRef?.current) return;
    const p = parentRef.current.position;

    refs.current.forEach((r, i) => {
      if (!r) return;
      r.position.x = p.x;
      r.position.y = p.y - i * 0.2;
      r.position.z = p.z + i * 0.3;

      const s = (0.05 + (5 - i) * 0.015) * scale;
      r.scale.set(s, s, s);
      if (r.material) r.material.opacity = 0.1 + 0.05 * (5 - i);
    });
  });

  return (
    <group>
      {new Array(4).fill(0).map((_, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} position={[0, 0, 0]}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshStandardMaterial
            emissive={"#ffbe6b"}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

// ========== Sol muy lejano ==========
function Sun() {
  const ref = useRef();

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.005; // rotación aún más lenta
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -2000]}>
      {/* Sol grande pero lejano */}
      <sphereGeometry args={[200, 64, 64]} />
      <meshStandardMaterial
        emissive={"#ffdd55"}
        emissiveIntensity={4}
        color={"#ffaa00"}
      />
      {/* Luz más potente para simular distancia */}
      <pointLight intensity={6} distance={5000} color={"#fff2aa"} />
    </mesh>
  );
}

// ========== UI Slider con número ==========
function SliderWithNumber({ label, min, max, step, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block text-sm mb-1">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1"
          aria-label={label}
        />
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!isNaN(v)) onChange(v);
          }}
          className="w-24 p-1 bg-gray-700 rounded text-sm"
        />
      </div>
    </div>
  );
}
