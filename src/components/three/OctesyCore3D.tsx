import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  Globe2,
  ShieldCheck,
  Activity,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export type ClusterMode = "unified" | "shield" | "traffic";
export type ClusterTheme = "lime" | "cyan" | "amber";
export type DisciplineKey = "systems" | "security" | "brand" | null;

interface OctesyCore3DProps {
  className?: string;
  activeDiscipline?: DisciplineKey;
}

const THEME_PALETTE: Record<
  ClusterTheme,
  {
    label: string;
    primary: number;
    secondary: number;
    tertiary: number;
    css: string;
  }
> = {
  lime: {
    label: "Edge Lime",
    primary: 0x8cc63f,
    secondary: 0x38bdf8,
    tertiary: 0xfbbf24,
    css: "#8CC63F",
  },
  cyan: {
    label: "Cyber Cyan",
    primary: 0x38bdf8,
    secondary: 0x8cc63f,
    tertiary: 0xfbbf24,
    css: "#38BDF8",
  },
  amber: {
    label: "Shield Amber",
    primary: 0xfbbf24,
    secondary: 0x38bdf8,
    tertiary: 0x8cc63f,
    css: "#FBBF24",
  },
};

const DISCIPLINE_META: Record<
  Exclude<DisciplineKey, null>,
  { label: string }
> = {
  systems: {
    label: "Systems & Cloud · Distributed Software Architecture & APIs",
  },
  security: {
    label: "Zero-Trust Security · Active Fresnel Shield & Encrypted Mesh",
  },
  brand: {
    label: "Global Network · Low-Latency Edge Nodes & Digital Experience",
  },
};

// Reusable module-scope math objects (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();
const _tmpC = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();
const _color = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function latLonToVec3(
  latDeg: number,
  lonDeg: number,
  radius: number,
  out = new THREE.Vector3(),
): THREE.Vector3 {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

function createGlobeGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#090e17";
    ctx.fillRect(0, 0, 1024, 512);

    // Soft radial equatorial gradient for architectural depth
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "rgba(30, 41, 59, 0.35)");
    grad.addColorStop(0.5, "rgba(15, 23, 42, 0.05)");
    grad.addColorStop(1, "rgba(30, 41, 59, 0.35)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle longitude & latitude grid lines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Crisp hairline PCB / network data tracks inside equator band
    ctx.strokeStyle = "rgba(140, 198, 63, 0.18)";
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 16; i++) {
      const y = 110 + ((i * 23) % 290);
      const xStart = (i * 97) % 860;
      const len = 80 + (i % 4) * 55;
      ctx.beginPath();
      ctx.moveTo(xStart, y);
      ctx.lineTo(xStart + len, y);
      ctx.stroke();
      ctx.fillStyle = "rgba(140, 198, 63, 0.38)";
      ctx.beginPath();
      ctx.arc(xStart + len, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    const cx = 256;
    const cy = 256;

    // Fine concentric measurement rings
    [90, 145, 200, 244].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx === 2 ? "rgba(140,198,63,0.34)" : "rgba(148,163,184,0.16)";
      ctx.lineWidth = idx === 2 ? 1.5 : 1;
      if (idx === 1 || idx === 3) ctx.setLineDash([4, 8]);
      else ctx.setLineDash([]);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Precision crosshair ticks
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 45 === 0;
      ctx.beginPath();
      ctx.moveTo(
        cx + Math.cos(a) * (major ? 190 : 195),
        cy + Math.sin(a) * (major ? 190 : 195),
      );
      ctx.lineTo(cx + Math.cos(a) * 204, cy + Math.sin(a) * 204);
      ctx.strokeStyle = major
        ? "rgba(140,198,63,0.6)"
        : "rgba(148,163,184,0.22)";
      ctx.lineWidth = major ? 1.5 : 1;
      ctx.stroke();
    }

    // Soft center glow vignette
    const radGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 240);
    radGrad.addColorStop(0, "rgba(140,198,63,0.14)");
    radGrad.addColorStop(0.55, "rgba(56,189,248,0.04)");
    radGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export const OctesyCore3D: React.FC<OctesyCore3DProps> = ({
  className = "",
  activeDiscipline = null,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<ClusterMode>("unified");
  const themeRef = useRef<ClusterTheme>("lime");
  const externalDisciplineRef = useRef<DisciplineKey>(activeDiscipline);
  const resetCountRef = useRef<number>(0);

  const [mode, setMode] = useState<ClusterMode>("unified");
  const [theme, setTheme] = useState<ClusterTheme>("lime");
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [activeHoverLabel, setActiveHoverLabel] = useState<string>(
    "Global Network · Software · Zero-Trust Security Mesh",
  );

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    externalDisciplineRef.current = activeDiscipline;
    if (activeDiscipline) {
      setActiveHoverLabel(DISCIPLINE_META[activeDiscipline].label);
    } else {
      setActiveHoverLabel(
        "Global Network · Software · Zero-Trust Security Mesh",
      );
    }
  }, [activeDiscipline]);

  const handleReset = () => {
    setMode("unified");
    setTheme("lime");
    resetCountRef.current += 1;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 780;
    const height = container.clientHeight || 620;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05080f);
    scene.fog = new THREE.FogExp2(0x05080f, 0.042);

    const FOV_DEG = 34;
    const camera = new THREE.PerspectiveCamera(
      FOV_DEG,
      width / height,
      0.1,
      100,
    );
    const computeCameraZ = (aspect: number) => {
      const halfVFov = THREE.MathUtils.degToRad(FOV_DEG) / 2;
      const tanHalfV = Math.tan(halfVFov);
      // Fit full orbital radius (~2.48 with module rings) horizontally and vertically with margin
      const fitV = 2.42 / tanHalfV;
      const fitH = 2.58 / Math.max(tanHalfV * aspect, 0.25);
      return Math.max(7.4, fitV, fitH);
    };
    const initialZ = computeCameraZ(width / height);
    camera.position.set(0.0, 1.48, initialZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored,
    );

    // Subtle studio environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Clean three-point studio lighting (warm key, cool hemisphere fill, crisp rim)
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0b1220, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    rimLight.position.set(-5, 2, -5);
    scene.add(rimLight);

    const coreAccentLight = new THREE.PointLight(0x8cc63f, 5.5, 10, 1.5);
    coreAccentLight.position.set(2.4, 1.4, 2.6);
    scene.add(coreAccentLight);

    // OrbitControls — drag smoothly to rotate, keep page scroll unlocked
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 1.65;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.target.set(0, -0.02, 0);

    let userDragging = false;
    let lastResetCount = resetCountRef.current;
    controls.addEventListener("start", () => {
      userDragging = true;
    });
    controls.addEventListener("end", () => {
      userDragging = false;
    });

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const globeTex = createGlobeGridTexture(maxAniso);
    const floorTex = createFloorGridTexture(maxAniso);

    // Root hero assembly centered cleanly above bottom control dock
    const heroGroup = new THREE.Group();
    heroGroup.position.y = 0.22;
    scene.add(heroGroup);

    // === 1. BASE ARCHITECTURAL CALIBRATION DISC ===
    const floorDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.MeshBasicMaterial({
        map: floorTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
      }),
    );
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.y = -1.78;
    heroGroup.add(floorDisc);

    // Ambient distant starfield / network dust (clean minimal depth)
    const starCount = 180;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 4.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) * 0.7;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3),
    );
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.032,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Shared architectural PBR materials
    const alloyMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.25,
    });
    const darkMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 0.6,
    });
    const primaryMat = new THREE.MeshStandardMaterial({
      color: 0x8cc63f,
      emissive: 0x8cc63f,
      emissiveIntensity: 1.45,
      roughness: 0.2,
      metalness: 0.2,
    });
    const secondaryMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.3,
      roughness: 0.2,
      metalness: 0.2,
    });
    const tertiaryMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xfbbf24,
      emissiveIntensity: 1.3,
      roughness: 0.2,
      metalness: 0.2,
    });

    // Globe rotation container (Network + Software + Security layers)
    const globeRoot = new THREE.Group();
    heroGroup.add(globeRoot);

    const GLOBE_RADIUS = 1.32;
    const interactiveMeshes: THREE.Object3D[] = [];

    // === 2. SOFTWARE CORE: SLEEK ARCHITECTURAL NETWORK GLOBE ===
    const coreSphereMat = new THREE.MeshStandardMaterial({
      map: globeTex,
      roughness: 0.55,
      metalness: 0.45,
      emissive: 0x0c192c,
      emissiveIntensity: 0.65,
    });
    const coreSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS, 48, 48),
      coreSphereMat,
    );
    coreSphere.layers.enable(1);
    coreSphere.userData = {
      label: DISCIPLINE_META.systems.label,
      disciplineKey: "systems",
    };
    globeRoot.add(coreSphere);
    interactiveMeshes.push(coreSphere);

    // Subtle precision geodesic latitude/longitude wireframe cage
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.42,
    });
    const geoEdges = new THREE.EdgesGeometry(
      new THREE.IcosahedronGeometry(GLOBE_RADIUS + 0.015, 2),
    );
    const globeWire = new THREE.LineSegments(geoEdges, wireframeMat);
    globeRoot.add(globeWire);

    // === 3. NETWORK LAYER: 168 FIBONACCI DISTRIBUTED EDGE NODES ===
    const nodeCount = 168;
    const nodeGeo = new THREE.SphereGeometry(0.019, 8, 8);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodeCoords: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const p = new THREE.Vector3(
        Math.cos(theta) * rAtY * (GLOBE_RADIUS + 0.024),
        y * (GLOBE_RADIUS + 0.024),
        Math.sin(theta) * rAtY * (GLOBE_RADIUS + 0.024),
      );
      nodeCoords.push(p);
      _dummy.position.copy(p);
      const isHighlight = i % 9 === 0;
      _dummy.scale.setScalar(isHighlight ? 1.55 : 0.78);
      _dummy.updateMatrix();
      nodeInstances.setMatrixAt(i, _dummy.matrix);
      _color.setHex(isHighlight ? 0x8cc63f : 0x64748b);
      nodeInstances.setColorAt(i, _color);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor)
      nodeInstances.instanceColor.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    globeRoot.add(nodeInstances);

    // === 4. MAJOR GLOBAL HUB BEACONS (Dhaka, Singapore, London, Frankfurt, NYC, Tokyo) ===
    const hubs = [
      { name: "Dhaka HQ", lat: 23.81, lon: 90.41, primary: true },
      { name: "Singapore", lat: 1.35, lon: 103.82, primary: false },
      { name: "Tokyo", lat: 35.68, lon: 139.69, primary: false },
      { name: "Frankfurt", lat: 50.11, lon: 8.68, primary: false },
      { name: "London", lat: 51.51, lon: -0.13, primary: false },
      { name: "New York", lat: 40.71, lon: -74.01, primary: false },
      { name: "San Francisco", lat: 37.77, lon: -122.42, primary: false },
      { name: "Dubai", lat: 25.2, lon: 55.27, primary: false },
    ];

    const hubBeaconRings: THREE.Mesh[] = [];
    const hubPositions = hubs.map((h) => {
      const pos = latLonToVec3(h.lat, h.lon, GLOBE_RADIUS + 0.032);
      const normal = pos.clone().normalize();

      // Solid anchor dot
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(h.primary ? 0.052 : 0.036, 12, 12),
        h.primary ? primaryMat : secondaryMat,
      );
      dot.position.copy(pos);
      dot.layers.enable(1);
      dot.userData = {
        label: h.primary
          ? "Dhaka HQ Core · Routing Global Edge Traffic"
          : `${h.name} Edge Node · Encrypted Zero-Trust PoP`,
        disciplineKey: "brand",
      };
      globeRoot.add(dot);
      interactiveMeshes.push(dot);

      // Flat surface pulse ring aligned to sphere normal
      const ringMat = new THREE.MeshBasicMaterial({
        color: h.primary ? 0x8cc63f : 0x38bdf8,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(
          h.primary ? 0.068 : 0.05,
          h.primary ? 0.088 : 0.065,
          24,
        ),
        ringMat,
      );
      ring.position.copy(pos);
      _quat.setFromUnitVectors(_up, normal);
      ring.quaternion.copy(_quat);
      ring.rotateX(-Math.PI / 2);
      globeRoot.add(ring);
      hubBeaconRings.push(ring);

      return pos;
    });

    // Smooth Great-Circle Network Arcs connecting hubs (hairline TubeGeometry)
    const connections: [number, number][] = [
      [0, 1],
      [0, 7],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 2],
      [7, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [2, 6],
    ];
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const arcMaterials: THREE.MeshBasicMaterial[] = [];

    connections.forEach(([aIdx, bIdx], idx) => {
      const start = hubPositions[aIdx];
      const end = hubPositions[bIdx];
      const mid = _tmpA.copy(start).add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.18 + dist * 0.24);

      const curve = new THREE.QuadraticBezierCurve3(
        start.clone(),
        mid.clone(),
        end.clone(),
      );
      arcCurves.push(curve);

      const mat = new THREE.MeshBasicMaterial({
        color: idx < 5 ? 0x8cc63f : 0x38bdf8,
        transparent: true,
        opacity: idx < 5 ? 0.52 : 0.32,
      });
      arcMaterials.push(mat);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.0065, 6, false);
      globeRoot.add(new THREE.Mesh(tubeGeo, mat));
    });

    // Animated Data Packets traveling cleanly along the great-circle arcs
    const packetCount = arcCurves.length * 4;
    const packetGeo = new THREE.CapsuleGeometry(0.011, 0.065, 4, 6);
    packetGeo.rotateX(Math.PI / 2);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const packetInstances = new THREE.InstancedMesh(
      packetGeo,
      packetMat,
      packetCount,
    );
    packetInstances.frustumCulled = false;
    packetInstances.computeBoundingSphere();
    globeRoot.add(packetInstances);

    const packetMeta = Array.from({ length: packetCount }, (_, i) => ({
      arcIdx: i % arcCurves.length,
      offset: Math.floor(i / arcCurves.length) / 4 + (i % 3) * 0.08,
      speed: 0.24 + (i % 4) * 0.04,
      reverse: i % 2 === 1,
    }));

    // === 5. CYBERSECURITY LAYER: GPU FRESNEL SHIELD SHELL WITH ACTIVE SCANNER ===
    const shieldUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0x8cc63f) },
      uIntensity: { value: 0.55 },
      uScanSpeed: { value: 1.0 },
    };

    const shieldShaderMat = new THREE.ShaderMaterial({
      uniforms: shieldUniforms,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uScanSpeed;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.8);

          // Smooth sweeping radar scan band across Y axis
          float scanPos = sin(uTime * 1.15 * uScanSpeed) * 1.6;
          float band = exp(-pow((vLocalPos.y - scanPos) * 5.2, 2.0));

          // Subtle latitude security contour shimmer
          float grid = smoothstep(0.92, 1.0, abs(sin(vLocalPos.y * 16.0))) * 0.14;

          float alpha = (fresnel * 0.55 + band * 0.35 + grid) * uIntensity;
          vec3 col = mix(uColor, vec3(1.0), band * 0.45);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });

    const shieldSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS + 0.32, 48, 36),
      shieldShaderMat,
    );
    shieldSphere.renderOrder = 3;
    shieldSphere.layers.enable(1);
    shieldSphere.userData = {
      label: DISCIPLINE_META.security.label,
      disciplineKey: "security",
    };
    heroGroup.add(shieldSphere);
    interactiveMeshes.push(shieldSphere);

    // Minimalist wireframe hex shield accent equatorial halo
    const shieldWireMat = new THREE.LineBasicMaterial({
      color: 0x8cc63f,
      transparent: true,
      opacity: 0.14,
    });
    const shieldWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(
        new THREE.IcosahedronGeometry(GLOBE_RADIUS + 0.33, 1),
      ),
      shieldWireMat,
    );
    heroGroup.add(shieldWire);

    // === 6. PRECISION ORBITAL HARDWARE RINGS & 3 SLEEK SOFTWARE/SECURITY WAFERS ===
    // Ultra-thin machined titanium equatorial & tilted telemetry rings (zero clunky lugs)
    const orbitGroupA = new THREE.Group();
    orbitGroupA.rotation.set(0.28, 0.1, -0.18);
    heroGroup.add(orbitGroupA);

    const primaryOrbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.06, 0.011, 12, 128),
      alloyMat,
    );
    primaryOrbitRing.rotation.x = Math.PI / 2;
    orbitGroupA.add(primaryOrbitRing);

    const accentArcRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.14, 0.008, 10, 96, Math.PI * 0.65),
      primaryMat,
    );
    accentArcRing.rotation.x = Math.PI / 2;
    orbitGroupA.add(accentArcRing);

    const orbitGroupB = new THREE.Group();
    orbitGroupB.rotation.set(-0.34, 0.25, 0.38);
    heroGroup.add(orbitGroupB);

    const secondaryOrbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.007, 10, 128),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
      }),
    );
    secondaryOrbitRing.rotation.x = Math.PI / 2;
    orbitGroupB.add(secondaryOrbitRing);

    // Three sleek floating architectural microservice/security modules seated tightly on Ring A (always inside frame!)
    const moduleNodes: {
      group: THREE.Group;
      key: Exclude<DisciplineKey, null>;
      angle: number;
      radius: number;
      accentRing: THREE.Mesh;
    }[] = [];

    const moduleDefs: {
      key: Exclude<DisciplineKey, null>;
      angle: number;
      emissive: THREE.Material;
    }[] = [
      { key: "systems", angle: 0.35, emissive: primaryMat },
      {
        key: "security",
        angle: 0.35 + (Math.PI * 2) / 3,
        emissive: secondaryMat,
      },
      { key: "brand", angle: 0.35 + (Math.PI * 4) / 3, emissive: tertiaryMat },
    ];

    moduleDefs.forEach((def) => {
      const mGroup = new THREE.Group();
      const radius = 2.06;
      mGroup.position.set(
        Math.cos(def.angle) * radius,
        0,
        Math.sin(def.angle) * radius,
      );

      // Sleek minimal stacked wafer / shield / prism geometry (crisp executive silhouette)
      if (def.key === "systems") {
        for (let s = -1; s <= 1; s++) {
          const wafer = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.022, 6),
            s === 0 ? def.emissive : darkMetalMat,
          );
          wafer.position.y = s * 0.055;
          wafer.layers.enable(1);
          wafer.userData = {
            label: DISCIPLINE_META.systems.label,
            disciplineKey: "systems",
          };
          mGroup.add(wafer);
          interactiveMeshes.push(wafer);
        }
      } else if (def.key === "security") {
        const shieldCore = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.08, 0.16, 6),
          darkMetalMat,
        );
        shieldCore.layers.enable(1);
        shieldCore.userData = {
          label: DISCIPLINE_META.security.label,
          disciplineKey: "security",
        };
        mGroup.add(shieldCore);
        interactiveMeshes.push(shieldCore);

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.024, 6),
          def.emissive,
        );
        cap.position.y = 0.09;
        mGroup.add(cap);
      } else {
        const prism = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.13, 0),
          darkMetalMat,
        );
        prism.layers.enable(1);
        prism.userData = {
          label: DISCIPLINE_META.brand.label,
          disciplineKey: "brand",
        };
        mGroup.add(prism);
        interactiveMeshes.push(prism);

        const band = new THREE.Mesh(
          new THREE.TorusGeometry(0.145, 0.012, 8, 24),
          def.emissive,
        );
        band.rotation.x = Math.PI / 2;
        mGroup.add(band);
      }

      const accentRing = new THREE.Mesh(
        new THREE.RingGeometry(0.19, 0.21, 32),
        new THREE.MeshBasicMaterial({
          color:
            def.key === "systems"
              ? 0x8cc63f
              : def.key === "security"
                ? 0x38bdf8
                : 0xfbbf24,
          transparent: true,
          opacity: 0.7,
          side: THREE.DoubleSide,
        }),
      );
      accentRing.rotation.x = -Math.PI / 2;
      accentRing.position.y = -0.11;
      mGroup.add(accentRing);

      orbitGroupA.add(mGroup);
      moduleNodes.push({
        group: mGroup,
        key: def.key,
        angle: def.angle,
        radius,
        accentRing,
      });
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // === POINTER TRACKING & THROTTLED RAYCASTING ===
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(0, 0);
    let pointerX = 0;
    let pointerY = 0;
    let lastRaycast = 0;
    let hoveredDiscipline: DisciplineKey = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(pointerX, pointerY);

      const now = performance.now();
      if (now - lastRaycast < 48) return;
      lastRaycast = now;

      raycaster.layers.set(1);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        setActiveHoverLabel(hitObj.userData.label);
        hoveredDiscipline = hitObj.userData.disciplineKey || null;
        renderer.domElement.style.cursor = "pointer";
      } else {
        hoveredDiscipline = null;
        setActiveHoverLabel(
          externalDisciplineRef.current
            ? DISCIPLINE_META[externalDisciplineRef.current].label
            : "Global Network · Software · Zero-Trust Security Mesh",
        );
        renderer.domElement.style.cursor = "grab";
      }
    };

    const handlePointerLeave = () => {
      hoveredDiscipline = null;
      setActiveHoverLabel(
        externalDisciplineRef.current
          ? DISCIPLINE_META[externalDisciplineRef.current].label
          : "Global Network · Software · Zero-Trust Security Mesh",
      );
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const rw = Math.max(entry.contentRect.width, 200);
        const rh = Math.max(entry.contentRect.height, 200);
        const nextAspect = rw / rh;
        camera.aspect = nextAspect;
        camera.updateProjectionMatrix();
        renderer.setSize(rw, rh);
        if (!userDragging) {
          const desiredZ = computeCameraZ(nextAspect);
          const dir = _tmpA.copy(camera.position).sub(controls.target);
          if (dir.lengthSq() > 0.0001) {
            dir.normalize().multiplyScalar(Math.hypot(desiredZ, 1.48));
            camera.position.copy(controls.target).add(dir);
          }
        }
      }
    });
    resizeObserver.observe(container);

    let currentTheme: ClusterTheme = "lime";
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync
          ? gl.getSyncParameter(sync, gl.SYNC_STATUS)
          : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const activeMode = modeRef.current;
      const activeTheme = themeRef.current;
      const activeFocus = hoveredDiscipline || externalDisciplineRef.current;
      const motionScale = prefersReduced ? 0.15 : 1;

      if (lastResetCount !== resetCountRef.current) {
        lastResetCount = resetCountRef.current;
        const resetZ = computeCameraZ(camera.aspect);
        camera.position.set(0.0, 1.48, resetZ);
        controls.target.set(0, -0.02, 0);
      }

      if (currentTheme !== activeTheme) {
        currentTheme = activeTheme;
        const pal = THEME_PALETTE[activeTheme];
        primaryMat.color.setHex(pal.primary);
        primaryMat.emissive.setHex(pal.primary);
        secondaryMat.color.setHex(pal.secondary);
        secondaryMat.emissive.setHex(pal.secondary);
        tertiaryMat.color.setHex(pal.tertiary);
        tertiaryMat.emissive.setHex(pal.tertiary);
        shieldUniforms.uColor.value.setHex(pal.primary);
        shieldWireMat.color.setHex(pal.primary);
        coreAccentLight.color.setHex(pal.primary);
        arcMaterials.forEach((m, idx) => {
          m.color.setHex(idx < 5 ? pal.primary : pal.secondary);
        });
      }

      const speedMul = (activeMode === "traffic" ? 2.2 : 1.0) * motionScale;

      // Update GLSL Fresnel Cybersecurity Shield
      shieldUniforms.uTime.value = elapsed;
      const targetShieldIntensity =
        activeMode === "shield" || activeFocus === "security"
          ? 1.15
          : activeFocus === "systems"
            ? 0.35
            : 0.62;
      shieldUniforms.uIntensity.value = THREE.MathUtils.damp(
        shieldUniforms.uIntensity.value,
        targetShieldIntensity,
        5,
        delta,
      );
      shieldUniforms.uScanSpeed.value = activeMode === "shield" ? 2.1 : 1.0;

      // Subtle architectural rotation
      globeRoot.rotation.y += delta * 0.14 * speedMul;
      shieldWire.rotation.y -= delta * 0.05 * motionScale;
      shieldWire.rotation.z += delta * 0.03 * motionScale;
      orbitGroupA.rotation.y += delta * 0.12 * speedMul;
      orbitGroupB.rotation.y -= delta * 0.08 * speedMul;
      floorDisc.rotation.z -= delta * 0.04 * motionScale;

      // Subtle breathing + pointer parallax on assembly
      heroGroup.position.y =
        0.22 + Math.sin(elapsed * 1.1 * motionScale) * 0.045;
      if (!userDragging && !prefersReduced) {
        heroGroup.rotation.x = THREE.MathUtils.damp(
          heroGroup.rotation.x,
          -pointerY * 0.12,
          3.8,
          delta,
        );
        heroGroup.rotation.z = THREE.MathUtils.damp(
          heroGroup.rotation.z,
          -pointerX * 0.08,
          3.8,
          delta,
        );
      }

      // Focus highlights on 3 orbital discipline modules
      moduleNodes.forEach((mod, idx) => {
        const isFocused = activeFocus === mod.key;
        const targetScale = isFocused ? 1.32 : 1.0;
        const s = THREE.MathUtils.damp(
          mod.group.scale.x,
          targetScale,
          8,
          delta,
        );
        mod.group.scale.setScalar(s);
        mod.group.position.y =
          Math.sin(elapsed * 1.8 + idx * 2.1) * 0.05 * motionScale;
        mod.group.rotation.y += delta * (isFocused ? 1.6 : 0.55) * motionScale;
        const ringMat = mod.accentRing.material as THREE.MeshBasicMaterial;
        ringMat.opacity = THREE.MathUtils.damp(
          ringMat.opacity,
          isFocused ? 1.0 : 0.48,
          8,
          delta,
        );
      });

      // Animate hub beacon pulse rings
      hubBeaconRings.forEach((ring, i) => {
        const cycle = (elapsed * 0.75 + i * 0.22) % 1;
        ring.scale.setScalar(1 + cycle * 1.35);
        const rMat = ring.material as THREE.MeshBasicMaterial;
        rMat.opacity =
          (1 - cycle) *
          (activeFocus === "brand" || activeMode === "traffic" ? 0.85 : 0.52);
      });

      // Stream elongated data packets cleanly along great-circle arcs
      for (let i = 0; i < packetCount; i++) {
        const pm = packetMeta[i];
        let t = (pm.offset + elapsed * pm.speed * speedMul) % 1;
        if (pm.reverse) t = 1 - t;
        const curve = arcCurves[pm.arcIdx];
        curve.getPointAt(t, _tmpA);
        curve.getTangentAt(t, _tmpB);
        if (pm.reverse) _tmpB.negate();
        _dummy.position.copy(_tmpA);
        _tmpC.copy(_tmpA).add(_tmpB);
        _dummy.lookAt(_tmpC);
        _dummy.scale.setScalar(
          activeMode === "traffic" || activeFocus === "brand" ? 1.25 : 0.9,
        );
        _dummy.updateMatrix();
        packetInstances.setMatrixAt(i, _dummy.matrix);
      }
      packetInstances.instanceMatrix.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost,
      );
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored,
      );
      controls.dispose();

      scene.traverse((obj) => {
        if (
          (obj as THREE.Mesh).isMesh ||
          (obj as THREE.LineSegments).isLineSegments ||
          (obj as THREE.Points).isPoints
        ) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material))
            m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });

      globeTex.dispose();
      floorTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] xl:min-h-[650px] bg-[#05080f] rounded-2xl overflow-hidden border border-[#F5F4F0]/14 ${className}`}
      data-inspect="true"
    >
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Top Minimal Viewport Readout */}
      <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between gap-4 text-xs">
        <span className="font-medium text-zinc-200 truncate">
          {activeHoverLabel}
        </span>
        <span className="hidden sm:inline font-mono text-zinc-400 shrink-0">
          {THEME_PALETTE[theme].label}
        </span>
      </div>

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#05080f] text-zinc-300 text-sm">
          Restoring 3D hardware acceleration context...
        </div>
      )}

      {/* Collapsible Bottom Control Dock (solid surface, zero WebGL blur) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-[calc(100%-1.5rem)] max-w-150">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-t-lg text-[11px] font-medium text-zinc-300 hover:text-white bg-[#0d111a]/95 border border-b-0 border-zinc-800 transition-colors"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-lime-brand" />
              <span>Show Network Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-lime-brand" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-[#0d111a]/95 border border-zinc-800 shadow-2xl">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMode("unified")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === "unified"
                    ? "bg-lime-brand text-black"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>Unified Mesh</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("shield")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === "shield"
                    ? "bg-cyan-brand text-black"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Security Scan</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("traffic")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === "traffic"
                    ? "bg-amber-brand text-black"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Data Flow</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
                {(Object.keys(THEME_PALETTE) as ClusterTheme[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    aria-label={`Switch network accent to ${THEME_PALETTE[key].label}`}
                    title={THEME_PALETTE[key].label}
                    className={`w-4 h-4 rounded-full transition-transform ${
                      theme === key
                        ? "scale-115 ring-2 ring-white"
                        : "opacity-70 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: THEME_PALETTE[key].css }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleReset}
                title="Reset 3D View"
                className="flex items-center justify-center w-8 h-8 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
