"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface NeuralNetworkFieldProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface NodeSpec {
  base: THREE.Vector3;
  phase: number;
  speed: number;
  baseScale: number;
  color: THREE.Color;
}

interface EdgeSpec {
  a: number;
  b: number;
  phase: number;
  speed: number;
  colorA: THREE.Color;
  colorB: THREE.Color;
}

interface SimulationState {
  nodePositions: THREE.Vector3[];
}

// ~60% leaner node & particle counts for spacious dark obsidian aesthetics
const NODE_COUNT = 38;
const VECTOR_PARTICLE_COUNT = 300;

const CYAN = new THREE.Color("#22D3EE");
const VIOLET = new THREE.Color("#7C3AED");
const SOFT_SLATE_CYAN = new THREE.Color("#38BDF8");

const CAMERA_ZONES = [
  { pos: new THREE.Vector3(0, 0.25, 14.5), look: new THREE.Vector3(0, 0, 0) },
  { pos: new THREE.Vector3(3.0, 1.4, 12.2), look: new THREE.Vector3(0.4, 0.2, 0) },
  { pos: new THREE.Vector3(-2.8, 0.5, 11.2), look: new THREE.Vector3(-0.2, -0.2, 0) },
  { pos: new THREE.Vector3(2.0, -1.6, 11.8), look: new THREE.Vector3(0.2, -1.1, 0) },
  { pos: new THREE.Vector3(0, -2.6, 14.0), look: new THREE.Vector3(0, -1.7, 0) },
];

function createSoftDustTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255, 255, 255, 0.72)");
  gradient.addColorStop(0.28, "rgba(180, 240, 255, 0.34)");
  gradient.addColorStop(0.65, "rgba(124, 58, 237, 0.08)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function NeuralNetworkField({
  scrollProgressRef,
  pointerRef,
}: NeuralNetworkFieldProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const instancedNodesRef = useRef<THREE.InstancedMesh>(null);
  const haloPointsRef = useRef<THREE.Points>(null);
  const linesGeometryRef = useRef<THREE.BufferGeometry>(null);
  const vectorCloudRef = useRef<THREE.Points>(null);

  const simRef = useRef<SimulationState | null>(null);
  const scratchRef = useRef({
    dummyObj: new THREE.Object3D(),
    cursorWorld: new THREE.Vector3(),
    tempDir: new THREE.Vector3(),
    tempColor: new THREE.Color(),
    targetCamPos: new THREE.Vector3(),
    targetLookAt: new THREE.Vector3(),
    currentLookAt: new THREE.Vector3(0, 0, 0),
    smoothPointer: new THREE.Vector2(0, 0),
  });

  const dustTexture = useMemo(() => createSoftDustTexture(), []);

  // Build calm, spacious neural constellation graph
  const {
    nodes,
    edges,
    linePositions,
    lineColors,
    haloPositions,
    haloColors,
  } = useMemo(() => {
    const generatedNodes: NodeSpec[] = [];
    const palette = [CYAN, SOFT_SLATE_CYAN, VIOLET];

    for (let i = 0; i < NODE_COUNT; i++) {
      const u = seededRandom(i + 1);
      const v = seededRandom(i + 101);
      const w = seededRandom(i + 201);

      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      // Push nodes gently toward peripheral & mid-depth space rather than crowding center text
      const radius = 3.8 + Math.pow(w, 0.78) * 7.6;

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      const y = radius * Math.cos(phi) * 0.88 - (i % 4 === 0 ? 1.4 : 0);
      const z = radius * Math.sin(phi) * Math.sin(theta) * 0.85 - 1.2;

      const base = new THREE.Vector3(x, y, z);
      const color = palette[i % palette.length].clone();

      generatedNodes.push({
        base,
        phase: seededRandom(i + 301) * Math.PI * 2,
        speed: 0.16 + seededRandom(i + 401) * 0.22,
        baseScale: 0.022 + seededRandom(i + 501) * 0.018,
        color,
      });
    }

    const generatedEdges: EdgeSpec[] = [];
    const degree = new Array<number>(NODE_COUNT).fill(0);

    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (degree[i] >= 3 || degree[j] >= 3) continue;
        const dist = generatedNodes[i].base.distanceTo(generatedNodes[j].base);
        if (dist < 4.9) {
          degree[i]++;
          degree[j]++;
          generatedEdges.push({
            a: i,
            b: j,
            phase: seededRandom(i * 31 + j) * Math.PI * 2,
            speed: 0.55 + seededRandom(i * 17 + j) * 0.65,
            colorA: generatedNodes[i].color,
            colorB: generatedNodes[j].color,
          });
        }
      }
    }

    const edgeCount = generatedEdges.length;
    const linePos = new Float32Array(edgeCount * 6);
    const lineCol = new Float32Array(edgeCount * 6);

    for (let e = 0; e < edgeCount; e++) {
      const edge = generatedEdges[e];
      const a = generatedNodes[edge.a].base;
      const b = generatedNodes[edge.b].base;

      linePos[e * 6] = a.x;
      linePos[e * 6 + 1] = a.y;
      linePos[e * 6 + 2] = a.z;
      linePos[e * 6 + 3] = b.x;
      linePos[e * 6 + 4] = b.y;
      linePos[e * 6 + 5] = b.z;
    }

    const haloPos = new Float32Array(NODE_COUNT * 3);
    const haloCol = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      haloPos[i * 3] = generatedNodes[i].base.x;
      haloPos[i * 3 + 1] = generatedNodes[i].base.y;
      haloPos[i * 3 + 2] = generatedNodes[i].base.z;
      haloCol[i * 3] = generatedNodes[i].color.r;
      haloCol[i * 3 + 1] = generatedNodes[i].color.g;
      haloCol[i * 3 + 2] = generatedNodes[i].color.b;
    }

    return {
      nodes: generatedNodes,
      edges: generatedEdges,
      linePositions: linePos,
      lineColors: lineCol,
      haloPositions: haloPos,
      haloColors: haloCol,
    };
  }, []);

  // Subtle soft-glow cyan/violet dust particles (~60% reduced)
  const { vectorPositions, vectorColors } = useMemo(() => {
    const pos = new Float32Array(VECTOR_PARTICLE_COUNT * 3);
    const col = new Float32Array(VECTOR_PARTICLE_COUNT * 3);
    const palette = [CYAN, VIOLET, SOFT_SLATE_CYAN];

    for (let i = 0; i < VECTOR_PARTICLE_COUNT; i++) {
      const angle = seededRandom(i + 1200) * Math.PI * 2;
      const bandRadius = 6.2 + seededRandom(i + 1400) * 13.0;
      const height = (seededRandom(i + 1600) - 0.5) * 15;
      const swirl = angle + bandRadius * 0.24;

      pos[i * 3] = Math.cos(swirl) * bandRadius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(swirl) * bandRadius - 3.0;

      const c = palette[i % 3];
      const intensity = 0.35 + seededRandom(i + 1800) * 0.35;
      col[i * 3] = c.r * intensity;
      col[i * 3 + 1] = c.g * intensity;
      col[i * 3 + 2] = c.b * intensity;
    }

    return { vectorPositions: pos, vectorColors: col };
  }, []);

  // Single ultra-subtle horizon grid plane beneath the field (no distracting vertical grid behind text)
  const gridGeometry = useMemo(() => {
    const vertices: number[] = [];
    const extent = 28;
    const step = 3.5;

    for (let i = -extent; i <= extent; i += step) {
      vertices.push(-extent, -6.4, i, extent, -6.4, i);
      vertices.push(i, -6.4, -extent, i, -6.4, extent);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geom;
  }, []);

  useEffect(() => {
    simRef.current = {
      nodePositions: nodes.map((n) => n.base.clone()),
    };

    const mesh = instancedNodesRef.current;
    if (mesh) {
      for (let i = 0; i < nodes.length; i++) {
        mesh.setColorAt(i, nodes[i].color);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }, [nodes]);

  useEffect(() => {
    return () => {
      dustTexture?.dispose();
      gridGeometry.dispose();
    };
  }, [dustTexture, gridGeometry]);

  useFrame((state) => {
    const sim = simRef.current;
    if (!sim) return;

    const scratch = scratchRef.current;
    const elapsed = state.clock.getElapsedTime();

    // Gentle damped pointer interpolation
    scratch.smoothPointer.x = THREE.MathUtils.lerp(
      scratch.smoothPointer.x,
      pointerRef.current.x,
      0.04
    );
    scratch.smoothPointer.y = THREE.MathUtils.lerp(
      scratch.smoothPointer.y,
      pointerRef.current.y,
      0.04
    );

    const scroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const scaled = scroll * (CAMERA_ZONES.length - 1);
    const idx = Math.min(Math.floor(scaled), CAMERA_ZONES.length - 2);
    const frac = scaled - idx;
    const smoothFrac = frac * frac * (3 - 2 * frac);

    const zA = CAMERA_ZONES[idx];
    const zB = CAMERA_ZONES[idx + 1];

    scratch.targetCamPos.lerpVectors(zA.pos, zB.pos, smoothFrac);
    scratch.targetCamPos.x += scratch.smoothPointer.x * 0.6;
    scratch.targetCamPos.y += scratch.smoothPointer.y * 0.38;

    scratch.targetLookAt.lerpVectors(zA.look, zB.look, smoothFrac);
    scratch.targetLookAt.x += scratch.smoothPointer.x * 0.2;
    scratch.targetLookAt.y += scratch.smoothPointer.y * 0.14;

    camera.position.lerp(scratch.targetCamPos, 0.04);
    scratch.currentLookAt.lerp(scratch.targetLookAt, 0.045);
    camera.lookAt(scratch.currentLookAt);

    // Calm, ambient field drift
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        elapsed * 0.011 + scratch.smoothPointer.x * 0.1,
        0.035
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -scratch.smoothPointer.y * 0.06 + scroll * 0.12,
        0.035
      );
    }

    scratch.cursorWorld.set(
      scratch.smoothPointer.x * 7.2,
      scratch.smoothPointer.y * 4.2 - scroll * 2.0,
      1.8
    );

    const mesh = instancedNodesRef.current;
    const haloGeom = haloPointsRef.current?.geometry;
    const haloPosAttr = haloGeom?.getAttribute("position") as
      | THREE.BufferAttribute
      | undefined;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const pos = sim.nodePositions[i];

      const breatheX = Math.sin(elapsed * node.speed + node.phase) * 0.13;
      const breatheY = Math.cos(elapsed * (node.speed * 0.85) + node.phase) * 0.13;
      const breatheZ = Math.sin(elapsed * 0.22 + node.phase * 1.3) * 0.1;

      pos.set(
        node.base.x + breatheX,
        node.base.y + breatheY,
        node.base.z + breatheZ
      );

      scratch.tempDir.subVectors(pos, scratch.cursorWorld);
      const dist = scratch.tempDir.length();
      let boostScale = 1;

      if (dist < 4.2 && dist > 0.001) {
        scratch.tempDir.normalize();
        const factor = (4.2 - dist) / 4.2;
        const push = dist < 2.1 ? factor * 0.48 : -factor * 0.15;
        pos.addScaledVector(scratch.tempDir, push);
        boostScale = 1 + factor * 0.35;
      }

      if (mesh) {
        scratch.dummyObj.position.copy(pos);
        const s =
          node.baseScale *
          boostScale *
          (1 + Math.sin(elapsed * 0.9 + node.phase) * 0.08);
        scratch.dummyObj.scale.setScalar(s);
        scratch.dummyObj.updateMatrix();
        mesh.setMatrixAt(i, scratch.dummyObj.matrix);
      }

      if (haloPosAttr) {
        haloPosAttr.setXYZ(i, pos.x, pos.y, pos.z);
      }
    }

    if (mesh) mesh.instanceMatrix.needsUpdate = true;
    if (haloPosAttr) haloPosAttr.needsUpdate = true;

    // Update thin, subtle connecting lines (low opacity, zero harsh flashes)
    const lGeom = linesGeometryRef.current;
    if (lGeom) {
      const posAttr = lGeom.getAttribute("position") as THREE.BufferAttribute;
      const colAttr = lGeom.getAttribute("color") as THREE.BufferAttribute;

      for (let e = 0; e < edges.length; e++) {
        const edge = edges[e];
        const a = sim.nodePositions[edge.a];
        const b = sim.nodePositions[edge.b];

        posAttr.setXYZ(e * 2, a.x, a.y, a.z);
        posAttr.setXYZ(e * 2 + 1, b.x, b.y, b.z);

        const pulse =
          0.55 + 0.35 * (0.5 + 0.5 * Math.sin(elapsed * edge.speed + edge.phase));
        const pulseB =
          0.55 + 0.35 * (0.5 + 0.5 * Math.sin(elapsed * edge.speed + edge.phase + 0.8));

        scratch.tempColor.copy(edge.colorA).multiplyScalar(pulse);
        colAttr.setXYZ(e * 2, scratch.tempColor.r, scratch.tempColor.g, scratch.tempColor.b);

        scratch.tempColor.copy(edge.colorB).multiplyScalar(pulseB);
        colAttr.setXYZ(
          e * 2 + 1,
          scratch.tempColor.r,
          scratch.tempColor.g,
          scratch.tempColor.b
        );
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    // Slow ambient rotation on subtle dust cloud
    if (vectorCloudRef.current) {
      vectorCloudRef.current.rotation.y = elapsed * 0.014 + scroll * 0.3;
      vectorCloudRef.current.rotation.z = Math.sin(elapsed * 0.04) * 0.03;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[8, 6, 8]} intensity={0.85} color="#00F0FF" />
      <pointLight position={[-8, -4, 4]} intensity={0.7} color="#7C3AED" />

      <group ref={groupRef}>
        {/* Subtle Small Neural Core Nodes */}
        <instancedMesh ref={instancedNodesRef} args={[undefined, undefined, NODE_COUNT]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial transparent opacity={0.55} toneMapped={false} />
        </instancedMesh>

        {/* Soft Ambient Glow Halos */}
        <points ref={haloPointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[haloPositions, 3]} />
            <bufferAttribute attach="attributes-color" args={[haloColors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.44}
            map={dustTexture ?? undefined}
            vertexColors
            transparent
            opacity={0.32}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            sizeAttenuation
          />
        </points>

        {/* Thin Low-Opacity Synaptic Hairlines (0.12 opacity) */}
        <lineSegments>
          <bufferGeometry ref={linesGeometryRef}>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
            <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.12}
            depthWrite={false}
          />
        </lineSegments>
      </group>

      {/* Subtle Soft-Glow Cyan & Violet Dust Particles */}
      <points ref={vectorCloudRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[vectorPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[vectorColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          map={dustTexture ?? undefined}
          vertexColors
          transparent
          opacity={0.3}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Whisper-Soft Spatial Floor Horizon Grid */}
      <lineSegments geometry={gridGeometry}>
        <lineBasicMaterial
          color="#00F0FF"
          transparent
          opacity={0.032}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}
