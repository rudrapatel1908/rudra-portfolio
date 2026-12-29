"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Component,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { rigs, useStudio } from "../studio/Studio";
import * as THREE from "three";

type Lighting = ReturnType<typeof useStudio>["settings"];
type Props = {
  onReady?: () => void;
  playIntro: boolean;
  skipped: boolean;
  onBuilt: () => void;
};

// Coordinates are local to the tilted network. The first point is the hub.
const points = [
  [0, 0, 0.32],
  [-1.46, 1.04, 0.68],
  [1.12, 1.28, -0.65],
  [1.55, -0.55, 0.9],
  [-0.74, -1.4, -0.64],
  [-2.71, 0.06, -0.6],
  [-2.17, 1.95, -0.89],
  [0.05, 2.52, 0.38],
  [2.34, 1.58, 0.45],
  [2.64, -0.42, -0.78],
  [1.47, -2.13, 0.15],
  [-0.43, -2.52, 0.62],
  [-2.26, -1.56, 0.38],
].map(([x, y, z]) => new THREE.Vector3(x, y, z));

const radii = [
  0.55, 0.19, 0.16, 0.21, 0.17, 0.14, 0.17, 0.12, 0.2, 0.16, 0.18, 0.12, 0.18,
];
const edges = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 6],
  [1, 7],
  [2, 8],
  [3, 9],
  [3, 10],
  [4, 11],
  [4, 12],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 5],
  [1, 5],
  [2, 7],
  [3, 8],
  [4, 10],
];

const routes = edges.map((_, i) => ({
  delay:
    i < 5
      ? 0.12 + i * 0.045
      : i < 12
        ? 0.55 + (i - 5) * 0.04
        : 1 + (i - 12) * 0.038,
}));

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => 1 - (1 - clamp(n)) ** 3;

// A clear coat catches the studio lights. A second, translucent shell
// gives the edges a petrol tint without loading an HDR image.
function Bead({ index }: { index: number }) {
  const hub = index === 0;
  const radius = radii[index];
  return (
    <group position={points[index]}>
      <mesh>
        <sphereGeometry args={[radius * 0.91, 40, 28]} />
        <meshPhysicalMaterial
          color={hub ? "#086c70" : "#349692"}
          emissive="#086c70"
          emissiveIntensity={hub ? 0.055 : 0.025}
          roughness={0.24}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.055}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius, 40, 28]} />
        <meshPhongMaterial
          color="#96e8d7"
          specular="#ffffff"
          shininess={48}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

const up = new THREE.Vector3(0, 1, 0);
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));

// A drafting plane, in the same local coordinates as the network.
function draftingLines() {
  const data: number[] = [];
  function line(x: number, y: number, u: number, v: number) {
    data.push(x, y, 0, u, v, 0);
  }
  for (let i = 0; i < 120; i++) {
    const angle = (i * Math.PI) / 60;
    const x = Math.cos(angle),
      y = Math.sin(angle);
    const length = i % 10 === 0 ? 0.14 : i % 5 === 0 ? 0.085 : 0.045;
    line(x * (3.12 - length), y * (3.12 - length), x * 3.12, y * 3.12);
    if (i % 2 === 0) {
      const end = angle + Math.PI / 60;
      line(x * 2.94, y * 2.94, Math.cos(end) * 2.94, Math.sin(end) * 2.94);
    }
  }
  for (const sign of [-1, 1]) {
    for (let i = 0.22; i < 2.89; i += 0.145) {
      line(sign * i, 0, sign * (i + 0.078), 0);
      line(0, sign * i, 0, sign * (i + 0.078));
    }
  }
  for (const { x, y } of points.slice(1)) {
    line(x - 0.11, y, x + 0.11, y);
    line(x, y - 0.11, x, y + 0.11);
  }
  return new Float32Array(data);
}
const guideVertices = draftingLines();
// Three elliptical paths, with subtle depth and a dotted registration circle.
const tracksData = [0, 1, 2, 3].map((i) => {
  const path: number[] = [];
  const a = i * 1.06 + 0.24;
  for (let j = 0; j < 240; j += i === 3 ? 2 : 1) {
    for (const k of [j, j + 1]) {
      const t = (k * Math.PI) / 120;
      const x = 3.03 * Math.cos(t),
        y = (i === 3 ? 3.03 : 0.98 + i * 0.21) * Math.sin(t);
      path.push(
        x * Math.cos(a) - y * Math.sin(a),
        x * Math.sin(a) + y * Math.cos(a),
        i === 3 ? -0.38 : 0.64 * Math.sin(t),
      );
    }
  }
  return new Float32Array(path);
});

// Runtime-generated alpha masks keep the intro independent of asset downloads.
function radialMask(side: number, soft: boolean) {
  const pixels = new Uint8Array(side * side * 4);
  for (let i = 0; i < side * side; i++) {
    const x = (((i % side) + 0.5) * 2) / side - 1;
    const y = ((Math.floor(i / side) + 0.5) * 2) / side - 1;
    const r = Math.hypot(x, y);
    const alpha = soft ? clamp(1 - r * r) ** 4 : smooth((1 - r) * 2.8);
    pixels.set([255, 255, 255, Math.round(alpha * 255)], i * 4);
  }
  return pixels;
}
const haloMask = radialMask(128, true);
const dotMask = radialMask(32, false);

// Deterministic spacing prevents the particles from jumping on re-render.
function dustPositions(count: number, front: boolean) {
  const coords = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = 2.399963 * i + (front ? 1.7 : 0);
    const radius = (front ? 1.96 : 2.08) + 0.83 * Math.sin(i * 7.37);
    coords.set(
      [
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        (front ? 0.66 : -1.04) + 0.29 * Math.cos(i * 3.72),
      ],
      i * 3,
    );
  }
  return coords;
}
const nearDust = dustPositions(17, true);
const farDust = dustPositions(39, false);

function Graph({
  playIntro,
  still,
  skipped,
  onBuilt,
  settings,
}: Omit<Props, "onReady"> & { still: boolean; settings: Lighting }) {
  const { preset, power, blinds, angle, paused } = settings;
  const color = rigs[preset];
  const tint = useRef<THREE.Color | null>(null);
  const target = useRef<THREE.Color | null>(null);
  const level = useRef(1);
  const side = useRef(-3.1);
  const glow = useRef<THREE.Sprite>(null);
  const studio = useRef<THREE.DirectionalLight>(null);
  const atmosphere = useRef<THREE.Group>(null);
  const frontInk = useRef<THREE.PointsMaterial>(null);
  const backInk = useRef<THREE.PointsMaterial>(null);
  const drafting = useRef<THREE.Group>(null);
  const sweep = useRef<THREE.Mesh>(null);
  const guideInk = useRef<THREE.LineBasicMaterial>(null);
  const sweepInk = useRef<THREE.MeshBasicMaterial>(null);
  const sent = useRef(false);
  const tracks = useRef<THREE.Group>(null);
  // Reuse vectors for every frame. Node centres and wire endpoints share the same coordinates.
  const coords = useRef<THREE.Vector3[] | null>(null);
  const vector = useRef<THREE.Vector3 | null>(null);
  const rig = useRef<THREE.Group>(null);
  const beads = useRef<THREE.Group>(null);
  const paths = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const cue = useRef({word:"", start:0, distance:0});
  useEffect(()=>{
    const change=(event:Event)=>{
      cue.current.word=(event as CustomEvent<string>).detail;
      cue.current.start=elapsed.current;
    };
    window.addEventListener("rp:word",change);
    return ()=>window.removeEventListener("rp:word",change);
  },[]);
  useLayoutEffect(() => {
    if (!playIntro) {
      elapsed.current = 0;
      cue.current={word:"",start:0,distance:0};
      sent.current = false;
    }
  }, [playIntro]);
  const { width, height } = useThree((state) => state.viewport);
  const fit = Math.min(width, height) / 6.96;

  useFrame(({ pointer }, dt) => {
    const positions = (coords.current ??= points.map(
      () => new THREE.Vector3(),
    ));
    const direction = (vector.current ??= new THREE.Vector3());
    const root = rig.current;
    const lines = paths.current;
    const nodes = beads.current;
    const rings = orbit.current;
    if (!root || !lines || !nodes || !rings) return;
    if (!playIntro) {
      sent.current = false;
      elapsed.current = 0;
      cue.current={word:"",start:0,distance:0};
      return;
    }
    const frozen = paused && sent.current;
    if (!frozen) elapsed.current += Math.min(dt, 0.125);
    const blend = still || paused ? 1 : 1 - Math.exp(-dt * 6);
    level.current +=
      (0.36 + power * 0.008 * (0.48 + blinds * 0.006) - level.current) * blend;
    side.current += ((preset === 1 ? 3.1 : -3.1) - side.current) * blend;
    const paint = (tint.current ??= new THREE.Color());
    const goal = (target.current ??= new THREE.Color());
    const shade = (
      material: THREE.Material & { color: THREE.Color },
      hex: string,
    ) => {
      material.color.lerp(goal.set(hex), blend);
    };
    const t = still ? 4 : elapsed.current + (skipped ? 4 : 0);
    const state=cue.current;
    const age=elapsed.current-state.start;
    const word=still?"":state.word;
    const pulse=Math.sin(Math.PI*clamp(age/3.6))**2;
    if(!frozen) state.distance+=Math.min(dt,.125)*pulse*(word==="performance" ? .54:word==="efficiency"?-.19:0);
    const lift = smooth((t - 1.53) / 1.33);
    const plane = drafting.current;
    const scan = sweep.current;
    const ink = guideInk.current;
    const light = sweepInk.current;
    if (plane && scan && ink && light) {
      plane.visible = t < 3.12;
      if (plane.visible) {
        const reveal = ease(t / 0.42);
        const fade = 1 - smooth((t - 2.18) / 0.94);
        plane.position.z = -0.015 - lift * 0.98;
        ink.opacity = 0.56 * reveal * fade;
        const progress = clamp((t - 0.2) / 1.66);
        scan.visible = progress > 0 && progress < 1;
        scan.scale.setScalar(0.18 + progress * 2.94);
        light.opacity = 0.68 * Math.sin(progress * Math.PI);
      }
    }
    const interact = smooth((t - 3.35) / 1.05);
    const pitch = 0.18 - (still ? 0 : interact * pointer.y * 0.16);
    const yaw =
      -0.29 +
      THREE.MathUtils.degToRad(angle) * lift +
      (still ? 0 : interact * (pointer.x * 0.21 + Math.sin(t * 0.48) * 0.08));
    // Start overhead, swing low to show the depth, then settle at a three-quarter angle.
    const arc = Math.sin(lift * Math.PI);
    root.rotation.x = THREE.MathUtils.damp(
      root.rotation.x,
      pitch * lift + 0.67 * arc,
      9,
      dt,
    );
    root.rotation.y = THREE.MathUtils.damp(
      root.rotation.y,
      yaw * lift - 0.32 * arc,
      9,
      dt,
    );
    if (still || frozen) {
      root.rotation.x = 0.18;
      root.rotation.y = -0.29 + THREE.MathUtils.degToRad(angle);
    }
    root.rotation.z = -0.06 * lift + 0.16 * arc;
    root.position.y = still ? 0 : Math.sin(t * 0.85) * 0.055 * interact;
    root.scale.setScalar(fit * (1 - 0.12 * arc) * (1+(word==="scalability" ? .045:0)*pulse));
    rings.position.set(0, 0, points[0].z * lift);
    rings.rotation.z = still ? 0 : t * 0.38;
    rings.scale.setScalar(ease((t - 1.53) / 0.8)*(1+(word==="security" ? .46:0)*pulse));

    // Use the existing animation clock. The flat plan stays clear until lift-off.
    const revealLight = smooth((t - 1.65) / 1.12);
    if (tracks.current) {
      tracks.current.rotation.z = still ? 0 : Math.sin(t * 0.23) * 0.075;
      tracks.current.visible = revealLight > 0;
      tracks.current.children.forEach((child) => {
        const ink = (
          child as THREE.LineSegments<
            THREE.BufferGeometry,
            THREE.LineBasicMaterial
          >
        ).material;
        ink.opacity = (0.34+(word==="security" ? .35:0)*pulse) * revealLight;
        shade(ink, color[3]);
      });
    }
    const time = still ? 0 : t;
    const halo = glow.current;
    if (halo) {
      shade(halo.material, color[10]);
      halo.position.copy(rings.position);
      halo.scale.setScalar(3.38 + 0.13 * Math.sin(time * 2.3));
      halo.material.opacity =
        revealLight * (0.26 + 0.04 * Math.sin(time * 2.3));
      halo.visible = revealLight > 0;
    }
    const key = studio.current;
    if (key) {
      key.position.set(
        side.current + 1.3 * Math.sin(time * 0.66) + root.rotation.y * 3,
        4.3 + 0.9 * Math.cos(time * 0.55) - root.rotation.x,
        4.2,
      );
      key.intensity = (2.65 + revealLight * 0.55) * level.current;
      key.color.lerp(goal.set(preset === 1 ? "#ffe7c1" : "#ffffff"), blend);
    }
    const dust = atmosphere.current;
    if (dust) {
      dust.visible = revealLight > 0;
      dust.children.forEach((layer, index) => {
        const front = index === 1;
        const speed = front ? 0.085 : -0.038;
        const offset = front ? 0.25 : -0.1;
        layer.rotation.z = time * speed;
        layer.position.x = root.rotation.y * offset;
        layer.position.y = Math.sin(time * (front ? 0.6 : 0.33)) * 0.08;
      });
    }
    if (frontInk.current) frontInk.current.opacity = revealLight * 0.46;
    if (backInk.current) backInk.current.opacity = revealLight * 0.26;

    nodes.children.forEach((node, i) => {
      const body = (
        node.children[0] as THREE.Mesh<
          THREE.SphereGeometry,
          THREE.MeshPhysicalMaterial
        >
      ).material;
      const shell = (
        node.children[1] as THREE.Mesh<
          THREE.SphereGeometry,
          THREE.MeshPhongMaterial
        >
      ).material;
      paint.set(color[10]);
      if (i > 0) paint.lerp(goal.set(color[11]), 0.105);
      body.color.lerp(paint, blend);
      body.emissive.lerp(goal.set(color[10]), blend);
      shade(shell, color[11]);
      const wave=word==="intelligence"?Math.exp(-((age-.24-i*.17)**2)/.09)
        :word==="impact"?Math.exp(-((age-.25-points[i].length()*.54)**2)/.075)
        :word==="reliability" ? .55*pulse*(.5+.5*Math.cos(age*5)):0;
      body.color.lerp(goal.set("#ffffff"),wave*.19*blend);
      const delay = i === 0 ? 0 : routes[i - 1].delay + 0.28;
      const materialise = smooth((t - 1.55 - i * 0.044) / 0.78);
      const pos = positions[i].copy(points[i]);
      pos.z *= lift;
      node.position.copy(pos);
      const breath = i === 0 && !still ? 1 + Math.sin(t * 2.3) * 0.035 : 1;
      const size =
        ease((t - delay) / 0.23) * (0.39 + 0.61 * materialise) * breath * (1+wave*.22);
      node.scale.set(size, size, size * (0.045 + 0.955 * materialise));
    });

    lines.children.forEach((route, i) => {
      const { delay } = routes[i];
      const [a, b] = edges[i];
      route.position.copy(positions[a]);
      direction.subVectors(positions[b], positions[a]);
      const length = direction.length();
      route.quaternion.setFromUnitVectors(up, direction.normalize());
      const [wire, spark] = route.children;
      shade(
        (wire as THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>)
          .material,
        color[3],
      );
      if (spark)
        for (const part of spark.children)
          shade(
            (part as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>)
              .material,
            color[4],
          );
      const fraction = ease((t - delay) / 0.46);
      wire.scale.y = length * fraction;
      wire.position.y = wire.scale.y / 2;
      wire.visible = fraction > 0;
      if (!spark) return;
      const phase = ((t - 2.7) * 0.52 + state.distance + i * 0.29) % 1;
      spark.visible =
        t > 2.7 && !still && fraction === 1 && phase > 0 && phase < 0.86;
      if (spark.visible) {
        const p = phase / 0.86;
        spark.position.y = p * length;
        spark.scale.setScalar(Math.min(1, p * 7, (1 - p) * 7));
      }
    });
    if (!sent.current && t >= 3.36) {
      sent.current = true;
      onBuilt();
    }
  });

  return (
    <group
      ref={rig}
      visible={playIntro}
      rotation={still || skipped ? [0.18, -0.29, -0.06] : [0, 0, 0]}
      scale={fit}
    >
      <directionalLight ref={studio} position={[-4, 5, 4]} intensity={2.45} />
      <sprite ref={glow} renderOrder={-2}>
        <spriteMaterial
          color="#5dcfbd"
          transparent
          depthWrite={false}
          opacity={0}
          toneMapped={false}
        >
          <dataTexture
            attach="map"
            args={[haloMask, 128, 128]}
            magFilter={THREE.LinearFilter}
            minFilter={THREE.LinearFilter}
            needsUpdate
          />
        </spriteMaterial>
      </sprite>
      <group ref={atmosphere}>
        {[farDust, nearDust].map((vertices, index) => (
          <points key={index} renderOrder={index === 0 ? -1 : 1}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[vertices, 3]}
              />
            </bufferGeometry>
            <pointsMaterial
              ref={index === 0 ? backInk : frontInk}
              size={index === 0 ? 2.3 : 3.3}
              sizeAttenuation={false}
              color="#086c70"
              transparent
              opacity={0}
              depthWrite={false}
              toneMapped={false}
            >
              <dataTexture
                attach="map"
                args={[dotMask, 32, 32]}
                magFilter={THREE.LinearFilter}
                minFilter={THREE.LinearFilter}
                needsUpdate
              />
            </pointsMaterial>
          </points>
        ))}
      </group>
      {/* Same clock as the graph. Hide the entire layer after the lift. */}
      <group ref={drafting}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[guideVertices, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            ref={guideInk}
            color="#086c70"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </lineSegments>
        <mesh ref={sweep}>
          <ringGeometry args={[0.989, 1, 192]} />
          <meshBasicMaterial
            ref={sweepInk}
            color="#086c70"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      </group>
      <group ref={tracks}>
        {tracksData.map((data, i) => (
          <lineSegments key={i}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[data, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              color="#086c70"
              transparent
              opacity={0}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>
        ))}
      </group>
      <group ref={paths}>
        {routes.map((_, i) => (
          <group key={i}>
            <mesh>
              <cylinderGeometry
                args={[i < 5 ? 0.011 : 0.008, i < 5 ? 0.011 : 0.008, 1, 8]}
              />
              <meshBasicMaterial
                color="#086c70"
                transparent
                opacity={i < 5 ? 0.68 : 0.45}
                depthWrite={false}
              />
            </mesh>
            {i % 3 === 0 && (
              <group>
                <mesh>
                  <sphereGeometry args={[0.046, 16, 12]} />
                  <meshBasicMaterial color="#aa582f" toneMapped={false} />
                </mesh>
                <mesh position={[0, -0.12, 0]}>
                  <cylinderGeometry args={[0.032, 0.002, 0.24, 8]} />
                  <meshBasicMaterial
                    color="#df9e65"
                    transparent
                    opacity={0.68}
                    depthWrite={false}
                  />
                </mesh>
              </group>
            )}
          </group>
        ))}
      </group>
      <group ref={beads}>
        {points.map((_, i) => (
          <Bead key={i} index={i} />
        ))}
      </group>
      <group ref={orbit} position={points[0]}>
        <mesh rotation={[1.09, 0.3, 0]}>
          <torusGeometry args={[0.76, 0.015, 10, 100]} />
          <meshBasicMaterial color="#fffaf2" />
        </mesh>
        <mesh rotation={[-0.54, 0.95, 0]}>
          <torusGeometry args={[0.65, 0.009, 8, 96]} />
          <meshBasicMaterial color="#e8fffd" />
        </mesh>
      </group>
    </group>
  );
}

function StaticGraph({ onReady, playIntro, onBuilt }: Props) {
  useEffect(() => {
    if (playIntro) onBuilt();
  }, [playIntro, onBuilt]);
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return (
    <svg
      viewBox="-3.3 -3.3 6.6 6.6"
      className="h-full w-full"
      opacity={playIntro ? 1 : 0}
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a].x}
          y1={-points[a].y}
          x2={points[b].x}
          y2={-points[b].y}
          stroke="#086c70"
          strokeWidth={0.018}
        />
      ))}
      {points.map(({ x, y }, i) => (
        <circle
          key={i}
          cx={x}
          cy={-y}
          r={radii[i]}
          fill={i ? "#d6eee6" : "#086c70"}
          stroke="#086c70"
          strokeWidth={0.025}
        />
      ))}
    </svg>
  );
}

class SceneBoundary extends Component<Props & { children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <StaticGraph
        onReady={this.props.onReady}
        playIntro={this.props.playIntro}
        onBuilt={this.props.onBuilt}
        skipped={this.props.skipped}
      />
    ) : (
      this.props.children
    );
  }
}

export default function NetworkScene({
  onReady,
  playIntro,
  onBuilt,
  skipped,
}: Props) {
  const { settings, change } = useStudio();
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(media.matches);
    sync();
    media.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    if (container.current) observer.observe(container.current);
    return () => {
      media.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={container}
      className="relative h-[min(72vw,34svh)] w-full md:h-[460px] lg:h-[560px]"
      role="img"
      aria-label="Interactive network with orbiting particles. Adjust the angle in Studio lighting."
      style={{ touchAction: "pan-y", cursor: "grab" }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        drag.current = { x: e.clientX, angle: settings.angle };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const value = drag.current.angle + (e.clientX - drag.current.x) * 0.48;
        change({ angle: Math.round(Math.max(-180, Math.min(180, value))) });
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
    >
      <SceneBoundary
        onReady={onReady}
        playIntro={playIntro}
        onBuilt={onBuilt}
        skipped={skipped}
      >
        {/* Native canvas fallback children can mount even while WebGL works.
            Only the error boundary should mount the interactive fallback logic. */}
        <Canvas
          camera={{ position: [0, 0, 10], fov: 40 }}
          resize={{ offsetSize: true }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          frameloop={
            playIntro && inView && !still && !settings.paused
              ? "always"
              : "demand"
          }
          onCreated={() => {
            onReady?.();
          }}
          fallback={<span>Connected network of glass nodes</span>}
        >
          <hemisphereLight args={["#ffffff", "#79958e", 1.25]} />
          <directionalLight
            position={[4, 2, -3]}
            color="#affff4"
            intensity={3.4}
          />
          <pointLight position={[2, -3, 4]} intensity={13} color="#fff0d5" />
          <Graph
            settings={settings}
            playIntro={playIntro}
            still={still}
            onBuilt={onBuilt}
            skipped={skipped}
          />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
