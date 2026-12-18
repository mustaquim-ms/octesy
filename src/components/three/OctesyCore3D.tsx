import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import {
  Atom,
  Maximize2,
  Zap,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export type ClusterMode = "unified" | "explode" | "hyper";
export type ClusterTheme = "lime" | "amber" | "cyan";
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
    secondary: 0x00d1ff,
    tertiary: 0xfdba21,
    css: "#8CC63F",
  },
  amber: {
    label: "Security Amber",
    primary: 0xfdba21,
    secondary: 0x8cc63f,
    tertiary: 0x00d1ff,
    css: "#FDBA21",
  },
  cyan: {
    label: "Cloud Cyan",
    primary: 0x00d1ff,
    secondary: 0xfdba21,
    tertiary: 0x8cc63f,
    css: "#00D1FF",
  },
};

const DISCIPLINE_META: Record<
  Exclude<DisciplineKey, null>,
  { index: number; label: string }
> = {
  systems: {
    index: 0,
    label: "Systems Engine · Multi-Region APIs & Cloud Infrastructure",
  },
  security: {
    index: 1,
    label: "Zero-Trust Vault · Automated WAF, mTLS & Penetration Audits",
  },
  brand: {
    index: 2,
    label: "Spatial Brand · High-Velocity UI Systems & 3D Web Flagships",
  },
};

// Reusable module-scope math objects (zero GC inside render loop)
const _dummy = new THREE.Object3D();
const _rayPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.7);
const _cursorWorld = new THREE.Vector3(0, -1.7, 0);
const _tmpVecA = new THREE.Vector3();
const _tmpVecB = new THREE.Vector3();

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

function createDialDeckTexture(
  accentCss: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = 512;
    const cy = 512;
    ctx.clearRect(0, 0, 1024, 1024);

    // Concentric radial calibration rings
    const radii = [180, 270, 355, 435, 488];
    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 2 ? accentCss : "rgba(255,255,255,0.16)";
      ctx.globalAlpha = idx === 2 ? 0.55 : 0.4;
      ctx.lineWidth = idx === 2 ? 2.5 : 1.5;
      if (idx === 1 || idx === 3) ctx.setLineDash([8, 12]);
      else ctx.setLineDash([]);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Degree tick marks around outer dial
    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const isMajor = deg % 45 === 0;
      const isMed = deg % 15 === 0;
      const inner = isMajor ? 412 : isMed ? 422 : 428;
      const outer = 435;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
      ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer);
      ctx.strokeStyle = isMajor ? accentCss : "rgba(255,255,255,0.28)";
      ctx.globalAlpha = isMajor ? 0.85 : 0.45;
      ctx.lineWidth = isMajor ? 2.5 : 1.2;
      ctx.stroke();
    }

    // Eight radial octagonal sightlines
    for (let i = 0; i < 8; i++) {
      const rad = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * 195, cy + Math.sin(rad) * 195);
      ctx.lineTo(cx + Math.cos(rad) * 345, cy + Math.sin(rad) * 345);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 126);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.82)");
    grad.addColorStop(0.55, "rgba(0, 0, 0, 0.36)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 116 + Math.floor(Math.sin(y * 1.7) * 14 + ((y * 37) % 19));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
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
    "Unified Octesy Core · Drag to orbit 360° or hover modules",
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
        "Unified Octesy Core · Drag to orbit 360° or hover modules",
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

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 620;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06080d);
    scene.fog = new THREE.FogExp2(0x06080d, 0.046);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0.0, 2.35, 7.25);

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
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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

    // Studio IBL Environment (mandatory for metallic & refractive surfaces)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // 3-Point Warm/Cool Studio Rig + Softboxes (skip RectAreaLight on software WebGL)
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x090d16, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6eb, 2.4);
    keyLight.position.set(5.5, 8.0, 6.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x67e8f9, 1.35);
    rimLight.position.set(-5.0, 3.5, -5.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xffffff, 3.2, 6, 3);
      topSoftbox.position.set(0, 5.2, 2.2);
      topSoftbox.lookAt(0, 0, 0);
      scene.add(topSoftbox);

      const sideSoftbox = new THREE.RectAreaLight(0x8cc63f, 2.4, 3, 5);
      sideSoftbox.position.set(-4.8, 1.2, 2.0);
      sideSoftbox.lookAt(0, 0, 0);
      scene.add(sideSoftbox);
    }

    // Dynamic internal & cursor point lights
    const coreLight = new THREE.PointLight(0x8cc63f, 11.0, 12, 1.5);
    coreLight.position.set(0, 0.2, 0);
    scene.add(coreLight);

    const accentPointLight = new THREE.PointLight(0x00d1ff, 5.5, 14, 1.6);
    accentPointLight.position.set(-3.2, 2.2, 2.8);
    scene.add(accentPointLight);

    const cursorGlowLight = new THREE.PointLight(0x8cc63f, 4.5, 5.5, 1.6);
    cursorGlowLight.position.set(0, -1.25, 0);
    scene.add(cursorGlowLight);

    // OrbitControls — keep enableZoom false so vertical page scroll is never hijacked
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 1.85;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.target.set(0, 0.15, 0);

    let userDragging = false;
    let lastResetCount = resetCountRef.current;
    controls.addEventListener("start", () => {
      userDragging = true;
    });
    controls.addEventListener("end", () => {
      userDragging = false;
    });

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dialTex = createDialDeckTexture("#8CC63F", maxAniso);
    const contactTex = createContactShadowTexture();
    const brushedBump = createBrushedMetalBumpTexture();

    // Shared Materials (varied roughness >= 0.25 across adjacent elements)
    const darkTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x12161f,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.45,
      anisotropy: 0.75,
      bumpMap: brushedBump,
      bumpScale: 0.008,
    });

    const satinGunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x262d3b,
      metalness: 0.78,
      roughness: 0.48,
    });

    const brightAlloyMat = new THREE.MeshPhysicalMaterial({
      color: 0x9ca3af,
      metalness: 0.96,
      roughness: 0.14,
      anisotropy: 0.85,
      clearcoat: 0.8,
    });

    const matteObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x090b10,
      metalness: 0.25,
      roughness: 0.78,
    });

    const sapphireCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xecfccb,
      metalness: 0.02,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 1,
      ior: 1.76,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0x8cc63f),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const primaryEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x8cc63f,
      emissive: 0x8cc63f,
      emissiveIntensity: 1.65,
      roughness: 0.22,
      metalness: 0.3,
    });

    const secondaryEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x00d1ff,
      emissive: 0x00d1ff,
      emissiveIntensity: 1.35,
      roughness: 0.22,
      metalness: 0.3,
    });

    const tertiaryEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0xfdba21,
      emissive: 0xfdba21,
      emissiveIntensity: 1.35,
      roughness: 0.22,
      metalness: 0.3,
    });

    // === 1. GROUNDED STAGE, CONTACT SHADOW & TELEMETRY DIAL FLOOR ===
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Subtle dark architectural floor deck (y = -1.74)
    const deckGeo = new THREE.CylinderGeometry(5.6, 5.8, 0.06, 64);
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x080b11,
      roughness: 0.82,
      metalness: 0.2,
    });
    const deckMesh = new THREE.Mesh(deckGeo, deckMat);
    deckMesh.position.y = -1.76;
    deckMesh.receiveShadow = !isSoftwareGl;
    stageGroup.add(deckMesh);

    // Soft contact shadow directly under the pedestal (y = -1.725)
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      }),
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -1.725;
    stageGroup.add(contactPlane);

    // Rotating precision compass calibration decal (y = -1.70, polygonOffset)
    const dialMat = new THREE.MeshBasicMaterial({
      map: dialTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const dialRingMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.6, 6.6),
      dialMat,
    );
    dialRingMesh.rotation.x = -Math.PI / 2;
    dialRingMesh.position.y = -1.7;
    stageGroup.add(dialRingMesh);

    // Cursor tracking floor reticle
    const cursorReticleMat = new THREE.MeshBasicMaterial({
      color: 0x8cc63f,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
    });
    const cursorReticle = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.27, 36),
      cursorReticleMat,
    );
    cursorReticle.rotation.x = -Math.PI / 2;
    cursorReticle.position.y = -1.67;
    stageGroup.add(cursorReticle);

    // === 2. INSTANCED ACOUSTIC / TELEMETRY PINS RING (72 PINS) ===
    const pinCount = 72;
    const pinGeo = new THREE.BoxGeometry(0.055, 0.34, 0.055);
    pinGeo.translate(0, 0.17, 0); // Bottom-center pivot flush on floor!
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x2b3342,
      metalness: 0.75,
      roughness: 0.32,
      emissive: 0x8cc63f,
      emissiveIntensity: 0.15,
    });
    const pinInstances = new THREE.InstancedMesh(pinGeo, pinMat, pinCount);
    pinInstances.frustumCulled = false;
    pinInstances.computeBoundingSphere();
    stageGroup.add(pinInstances);

    const pinMeta = Array.from({ length: pinCount }, (_, i) => {
      const angle = (i / pinCount) * Math.PI * 2;
      const radius = 2.65;
      return {
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        angle,
      };
    });

    // === 3. CHAMFERED OCTAGONAL SOVEREIGN PLINTH ===
    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.72;
    stageGroup.add(plinthGroup);

    const octLower = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.56, 0.22, 8),
      matteObsidianMat,
    );
    octLower.position.y = 0.11;
    octLower.castShadow = !isSoftwareGl;
    octLower.receiveShadow = !isSoftwareGl;
    plinthGroup.add(octLower);

    const octMid = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.36, 0.14, 8),
      darkTitaniumMat,
    );
    octMid.position.y = 0.29;
    plinthGroup.add(octMid);

    const octEmitterRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.028, 12, 8),
      primaryEmissiveMat,
    );
    octEmitterRing.rotation.x = Math.PI / 2;
    octEmitterRing.rotation.z = Math.PI / 8;
    octEmitterRing.position.y = 0.37;
    plinthGroup.add(octEmitterRing);

    // === 4. UNIFIED CORE ASSEMBLY (GIMBALS + ARMORED LOUVERS + CRYSTAL REACTOR) ===
    const coreAssembly = new THREE.Group();
    coreAssembly.position.y = 0.32;
    scene.add(coreAssembly);

    const interactiveMeshes: THREE.Object3D[] = [];

    // Helper to build a precision beveled architectural torus ring with bolt lugs
    const buildGimbalRing = (
      radius: number,
      tube: number,
      mainMat: THREE.Material,
      accentMat: THREE.Material,
      lugCount: number,
    ) => {
      const grp = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 20, 72),
        mainMat,
      );
      ring.castShadow = !isSoftwareGl;
      grp.add(ring);

      // Inlaid luminous track filament
      const track = new THREE.Mesh(
        new THREE.TorusGeometry(radius - tube * 0.55, 0.014, 10, 72),
        accentMat,
      );
      grp.add(track);

      // Machined titanium bracket lugs around circumference
      const lugGeo = new THREE.BoxGeometry(tube * 2.5, tube * 2.6, 0.16);
      for (let i = 0; i < lugCount; i++) {
        const a = (i / lugCount) * Math.PI * 2;
        const lug = new THREE.Mesh(lugGeo, brightAlloyMat);
        lug.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
        lug.rotation.z = a;
        grp.add(lug);
      }
      return grp;
    };

    // Outer Gimbal: Spatial Experience & Brand
    const outerGimbal = buildGimbalRing(
      1.78,
      0.055,
      darkTitaniumMat,
      tertiaryEmissiveMat,
      8,
    );
    outerGimbal.rotation.set(0.35, 0.25, 0);
    coreAssembly.add(outerGimbal);

    // Middle Gimbal: Zero-Trust Security Shield + 24 Instanced Armored Louver Fins
    const middleGimbal = buildGimbalRing(
      1.42,
      0.05,
      satinGunmetalMat,
      secondaryEmissiveMat,
      6,
    );
    middleGimbal.rotation.set(-0.55, 0.45, 0.2);
    coreAssembly.add(middleGimbal);

    const finCount = 24;
    const finGeo = new THREE.BoxGeometry(0.11, 0.22, 0.032);
    const finInstances = new THREE.InstancedMesh(
      finGeo,
      darkTitaniumMat,
      finCount,
    );
    finInstances.frustumCulled = false;
    finInstances.computeBoundingSphere();
    middleGimbal.add(finInstances);

    // Inner Gimbal: Core Compute & Systems Bus
    const innerGimbal = buildGimbalRing(
      1.06,
      0.042,
      brightAlloyMat,
      primaryEmissiveMat,
      4,
    );
    innerGimbal.rotation.set(0.75, -0.35, 0.4);
    coreAssembly.add(innerGimbal);

    // Central Octa-Crystal Reactor (multi-part composite)
    const reactorHeart = new THREE.Group();
    coreAssembly.add(reactorHeart);

    // Upper & Lower Faceted Sapphire Crystal Shells (separate for Explode View!)
    const upperCrystalProfile = [
      new THREE.Vector2(0.0, 0.72),
      new THREE.Vector2(0.42, 0.48),
      new THREE.Vector2(0.62, 0.04),
      new THREE.Vector2(0.0, 0.04),
    ];
    const upperCrystalGeo = new THREE.LatheGeometry(upperCrystalProfile, 8);
    upperCrystalGeo.computeVertexNormals();
    const upperCrystal = new THREE.Mesh(upperCrystalGeo, sapphireCrystalMat);
    upperCrystal.renderOrder = 2;
    upperCrystal.layers.enable(1);
    upperCrystal.userData = {
      label: "Unified Octesy Core · Systems, Security & Brand Under One Roof",
      nodeType: "core",
    };
    reactorHeart.add(upperCrystal);
    interactiveMeshes.push(upperCrystal);

    const lowerCrystalGeo = upperCrystalGeo.clone();
    lowerCrystalGeo.rotateX(Math.PI);
    const lowerCrystal = new THREE.Mesh(lowerCrystalGeo, sapphireCrystalMat);
    lowerCrystal.renderOrder = 2;
    lowerCrystal.layers.enable(1);
    lowerCrystal.userData = upperCrystal.userData;
    reactorHeart.add(lowerCrystal);
    interactiveMeshes.push(lowerCrystal);

    // Precision Equatorial Lock Collar around the crystal waist
    const waistCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.08, 8),
      darkTitaniumMat,
    );
    waistCollar.castShadow = !isSoftwareGl;
    reactorHeart.add(waistCollar);

    const waistGlowRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.665, 0.015, 10, 8),
      primaryEmissiveMat,
    );
    waistGlowRim.rotation.x = Math.PI / 2;
    waistGlowRim.rotation.z = Math.PI / 8;
    reactorHeart.add(waistGlowRim);

    // Internal Incandescent Neural Nucleus (visible through the sapphire shell!)
    const innerNucleus = new THREE.Group();
    reactorHeart.add(innerNucleus);

    const corePrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      primaryEmissiveMat,
    );
    innerNucleus.add(corePrism);

    const coreCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.39, 0),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      }),
    );
    innerNucleus.add(coreCage);

    // Inner twin orbital ribbons inside the crystal
    const helixCurveA = new THREE.CatmullRomCurve3(
      Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return new THREE.Vector3(
          Math.cos(a) * 0.42,
          Math.sin(a * 2) * 0.22,
          Math.sin(a) * 0.42,
        );
      }),
      true,
    );
    const helixTube = new THREE.Mesh(
      new THREE.TubeGeometry(helixCurveA, 48, 0.012, 8, true),
      secondaryEmissiveMat,
    );
    innerNucleus.add(helixTube);

    // === 5. THREE CONVERGING DISCIPLINE MONOLITH SATELLITES (SYSTEMS, SECURITY, BRAND) ===
    const satelliteConfigs: {
      key: Exclude<DisciplineKey, null>;
      angle: number;
      y: number;
      radius: number;
      emissiveMat: THREE.MeshStandardMaterial;
      label: string;
    }[] = [
      {
        key: "systems",
        angle: 0,
        y: 0.35,
        radius: 2.38,
        emissiveMat: primaryEmissiveMat,
        label: DISCIPLINE_META.systems.label,
      },
      {
        key: "security",
        angle: (Math.PI * 2) / 3,
        y: -0.22,
        radius: 2.38,
        emissiveMat: secondaryEmissiveMat,
        label: DISCIPLINE_META.security.label,
      },
      {
        key: "brand",
        angle: (Math.PI * 4) / 3,
        y: 0.16,
        radius: 2.38,
        emissiveMat: tertiaryEmissiveMat,
        label: DISCIPLINE_META.brand.label,
      },
    ];

    const satelliteNodes: {
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      baseAngle: number;
      baseY: number;
      baseRadius: number;
      key: Exclude<DisciplineKey, null>;
    }[] = [];

    const satBodyGeo = new THREE.CylinderGeometry(0.24, 0.18, 0.56, 6);
    const satCapGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.06, 6);
    const satHaloGeo = new THREE.TorusGeometry(0.32, 0.014, 10, 6);

    satelliteConfigs.forEach((cfg) => {
      const sGroup = new THREE.Group();
      const px = Math.cos(cfg.angle) * cfg.radius;
      const pz = Math.sin(cfg.angle) * cfg.radius;
      sGroup.position.set(px, cfg.y, pz);

      const hull = new THREE.Mesh(satBodyGeo, darkTitaniumMat.clone());
      hull.castShadow = !isSoftwareGl;
      hull.layers.enable(1);
      hull.userData = { label: cfg.label, disciplineKey: cfg.key };
      sGroup.add(hull);
      interactiveMeshes.push(hull);

      const topCap = new THREE.Mesh(satCapGeo, brightAlloyMat);
      topCap.position.y = 0.31;
      sGroup.add(topCap);

      const bottomTip = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.22, 6),
        satinGunmetalMat,
      );
      bottomTip.rotation.x = Math.PI;
      bottomTip.position.y = -0.39;
      sGroup.add(bottomTip);

      const emitterBand = new THREE.Mesh(satHaloGeo, cfg.emissiveMat);
      emitterBand.rotation.x = Math.PI / 2;
      emitterBand.position.y = 0.06;
      sGroup.add(emitterBand);

      coreAssembly.add(sGroup);
      satelliteNodes.push({
        group: sGroup,
        hitMesh: hull,
        baseAngle: cfg.angle,
        baseY: cfg.y,
        baseRadius: cfg.radius,
        key: cfg.key,
      });
    });

    // === 6. CONVERGENT FIBER-OPTIC CONDUITS & 120 STREAMING PACKETS ===
    const conduitCurves: THREE.CatmullRomCurve3[] = satelliteConfigs.map(
      (cfg) => {
        const sx = Math.cos(cfg.angle) * cfg.radius;
        const sz = Math.sin(cfg.angle) * cfg.radius;
        const midAngle = cfg.angle + 0.45;
        return new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, cfg.y, sz),
          new THREE.Vector3(
            Math.cos(midAngle) * 1.65,
            cfg.y + 0.55,
            Math.sin(midAngle) * 1.65,
          ),
          new THREE.Vector3(
            Math.cos(midAngle + 0.55) * 0.95,
            cfg.y * 0.35 - 0.18,
            Math.sin(midAngle + 0.55) * 0.95,
          ),
          new THREE.Vector3(0, 0, 0),
        ]);
      },
    );

    conduitCurves.forEach((curve, idx) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 52, 0.014, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0x8cc63f : idx === 1 ? 0x00d1ff : 0xfdba21,
        transparent: true,
        opacity: 0.32,
      });
      coreAssembly.add(new THREE.Mesh(tubeGeo, tubeMat));
    });

    const packetCount = 120;
    const packetGeo = new THREE.OctahedronGeometry(0.042, 0);
    packetGeo.scale(0.85, 0.85, 2.2);
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x8cc63f,
      emissiveIntensity: 1.7,
      roughness: 0.15,
    });
    const packetInstances = new THREE.InstancedMesh(
      packetGeo,
      packetMat,
      packetCount,
    );
    packetInstances.frustumCulled = false;
    packetInstances.computeBoundingSphere();
    coreAssembly.add(packetInstances);

    const packetMeta = Array.from({ length: packetCount }, (_, i) => ({
      curveIdx: i % conduitCurves.length,
      offset: i / packetCount,
      speed: 0.22 + (i % 6) * 0.04,
    }));

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // === POINTER INTERACTION & RAYCASTING ===
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(0, 0);
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let lastRaycast = 0;
    let hoveredDiscipline: DisciplineKey = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = true;
      pointerNdc.set(pointerX, pointerY);

      // Intersect floor calibration plane for spotlight & telemetry pin ripple
      raycaster.layers.set(0);
      raycaster.setFromCamera(pointerNdc, camera);
      raycaster.ray.intersectPlane(_rayPlane, _cursorWorld);

      const now = performance.now();
      if (now - lastRaycast < 42) return;
      lastRaycast = now;

      raycaster.layers.set(1);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        setActiveHoverLabel(hitObj.userData.label);
        hoveredDiscipline = hitObj.userData.disciplineKey || null;
        renderer.domElement.style.cursor = "pointer";
      } else {
        hoveredDiscipline = null;
        if (externalDisciplineRef.current) {
          setActiveHoverLabel(
            DISCIPLINE_META[externalDisciplineRef.current].label,
          );
        } else {
          setActiveHoverLabel(
            "Unified Octesy Core · Drag to orbit 360° or hover modules",
          );
        }
        renderer.domElement.style.cursor = "grab";
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      hoveredDiscipline = null;
      if (externalDisciplineRef.current) {
        setActiveHoverLabel(
          DISCIPLINE_META[externalDisciplineRef.current].label,
        );
      } else {
        setActiveHoverLabel(
          "Unified Octesy Core · Drag to orbit 360° or hover modules",
        );
      }
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const rw = Math.max(entry.contentRect.width, 200);
        const rh = Math.max(entry.contentRect.height, 200);
        camera.aspect = rw / rh;
        camera.updateProjectionMatrix();
        renderer.setSize(rw, rh);
      }
    });
    resizeObserver.observe(container);

    let explodeFactor = 0;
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
      const motionScale = prefersReduced ? 0.15 : 1;

      if (lastResetCount !== resetCountRef.current) {
        lastResetCount = resetCountRef.current;
        camera.position.set(0.0, 2.35, 7.25);
        controls.target.set(0, 0.15, 0);
      }

      if (currentTheme !== activeTheme) {
        currentTheme = activeTheme;
        const pal = THEME_PALETTE[activeTheme];
        primaryEmissiveMat.color.setHex(pal.primary);
        primaryEmissiveMat.emissive.setHex(pal.primary);
        secondaryEmissiveMat.color.setHex(pal.secondary);
        secondaryEmissiveMat.emissive.setHex(pal.secondary);
        tertiaryEmissiveMat.color.setHex(pal.tertiary);
        tertiaryEmissiveMat.emissive.setHex(pal.tertiary);
        sapphireCrystalMat.attenuationColor.setHex(pal.primary);
        coreLight.color.setHex(pal.primary);
        accentPointLight.color.setHex(pal.secondary);
        cursorGlowLight.color.setHex(pal.primary);
        cursorReticleMat.color.setHex(pal.primary);
        packetMat.emissive.setHex(pal.primary);
        pinMat.emissive.setHex(pal.primary);
      }

      // Smoothly damp Explode Assembly factor
      const targetExplode = activeMode === "explode" ? 1.0 : 0.0;
      explodeFactor = THREE.MathUtils.damp(
        explodeFactor,
        targetExplode,
        5.2,
        delta,
      );

      const speedMul = (activeMode === "hyper" ? 2.5 : 1.0) * motionScale;

      // Explode crystal halves, gimbal scales, and orbital radius cleanly
      upperCrystal.position.y = explodeFactor * 0.42;
      lowerCrystal.position.y = -explodeFactor * 0.42;
      outerGimbal.scale.setScalar(1 + explodeFactor * 0.24);
      middleGimbal.scale.setScalar(1 + explodeFactor * 0.14);
      innerGimbal.scale.setScalar(1 + explodeFactor * 0.06);

      // Gyroscopic gimbal harmonic rotations
      outerGimbal.rotation.y += delta * 0.24 * speedMul;
      outerGimbal.rotation.x =
        0.35 + Math.sin(elapsed * 0.45 * motionScale) * 0.16;

      middleGimbal.rotation.x -= delta * 0.34 * speedMul;
      middleGimbal.rotation.z =
        0.2 + Math.cos(elapsed * 0.55 * motionScale) * 0.18;

      innerGimbal.rotation.z += delta * 0.48 * speedMul;
      innerGimbal.rotation.y -= delta * 0.28 * speedMul;

      // Armored louver fins around the middle gimbal opening outward dynamically
      const finTilt =
        0.25 + explodeFactor * 0.72 + (activeMode === "hyper" ? 0.35 : 0);
      for (let i = 0; i < finCount; i++) {
        const a = (i / finCount) * Math.PI * 2;
        const r = 1.42 + explodeFactor * 0.14;
        _dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        _dummy.rotation.set(0, 0, a + Math.PI / 2);
        _dummy.rotateX(finTilt);
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        finInstances.setMatrixAt(i, _dummy.matrix);
      }
      finInstances.instanceMatrix.needsUpdate = true;

      // Inner incandescent nucleus & pulsing core light
      innerNucleus.rotation.y += delta * 0.85 * speedMul;
      innerNucleus.rotation.x = Math.sin(elapsed * 0.9 * motionScale) * 0.3;
      const pulse = 1 + Math.sin(elapsed * 3.2 * motionScale) * 0.07;
      corePrism.scale.setScalar(pulse);
      coreLight.intensity = 10.5 + Math.sin(elapsed * 3.2 * motionScale) * 2.5;

      // Subtle levitation + mouse parallax on core assembly
      coreAssembly.position.y =
        0.32 + Math.sin(elapsed * 1.15 * motionScale) * 0.06;
      if (!userDragging && !prefersReduced) {
        coreAssembly.rotation.y = THREE.MathUtils.damp(
          coreAssembly.rotation.y,
          pointerX * 0.38 + elapsed * 0.09,
          3.8,
          delta,
        );
        coreAssembly.rotation.x = THREE.MathUtils.damp(
          coreAssembly.rotation.x,
          -pointerY * 0.15,
          3.8,
          delta,
        );
      }

      // Rotate dial compass gently beneath pedestal
      dialRingMesh.rotation.z -= delta * 0.08 * speedMul;

      // Cursor reticle + volumetric spot on floor
      const rxTarget = pointerActive
        ? THREE.MathUtils.clamp(_cursorWorld.x, -4.0, 4.0)
        : Math.cos(elapsed * 0.65) * 2.2;
      const rzTarget = pointerActive
        ? THREE.MathUtils.clamp(_cursorWorld.z, -4.0, 4.0)
        : Math.sin(elapsed * 0.65) * 2.2;

      cursorReticle.position.x = THREE.MathUtils.damp(
        cursorReticle.position.x,
        rxTarget,
        10,
        delta,
      );
      cursorReticle.position.z = THREE.MathUtils.damp(
        cursorReticle.position.z,
        rzTarget,
        10,
        delta,
      );
      cursorGlowLight.position.set(
        cursorReticle.position.x,
        -1.1,
        cursorReticle.position.z,
      );

      // Update 72 instanced telemetry perimeter pins with cursor proximity ripple
      const rx = cursorReticle.position.x;
      const rz = cursorReticle.position.z;
      for (let i = 0; i < pinCount; i++) {
        const p = pinMeta[i];
        const dx = p.x - rx;
        const dz = p.z - rz;
        const distSq = dx * dx + dz * dz;
        const proximityBoost = Math.exp(-distSq * 0.65) * 1.75;
        const wave =
          0.55 + Math.sin(p.angle * 4 - elapsed * 2.8 * speedMul) * 0.25;
        const hScale = Math.max(0.25, wave + proximityBoost);
        _dummy.position.set(p.x, -1.73, p.z);
        _dummy.rotation.set(0, -p.angle, 0);
        _dummy.scale.set(1, hScale, 1);
        _dummy.updateMatrix();
        pinInstances.setMatrixAt(i, _dummy.matrix);
      }
      pinInstances.instanceMatrix.needsUpdate = true;

      // Update 3 Discipline Satellites (highlight on direct hover or left-panel selection)
      const activeFocus = hoveredDiscipline || externalDisciplineRef.current;
      satelliteNodes.forEach((sat, idx) => {
        const isFocused = activeFocus === sat.key;
        const r =
          sat.baseRadius + explodeFactor * 0.42 + (isFocused ? 0.16 : 0);
        const orbitAngle =
          sat.baseAngle + Math.sin(elapsed * 0.35 + idx) * 0.05 * motionScale;
        const targetY =
          sat.baseY +
          Math.sin(elapsed * 1.6 + idx * 2) * 0.08 * motionScale +
          (isFocused ? 0.2 : 0);

        sat.group.position.x = THREE.MathUtils.damp(
          sat.group.position.x,
          Math.cos(orbitAngle) * r,
          6.5,
          delta,
        );
        sat.group.position.z = THREE.MathUtils.damp(
          sat.group.position.z,
          Math.sin(orbitAngle) * r,
          6.5,
          delta,
        );
        sat.group.position.y = THREE.MathUtils.damp(
          sat.group.position.y,
          targetY,
          6.5,
          delta,
        );
        sat.group.rotation.y += delta * (isFocused ? 1.4 : 0.45) * speedMul;

        const targetScale = isFocused ? 1.18 : 1.0;
        const curScale = THREE.MathUtils.damp(
          sat.group.scale.x,
          targetScale,
          8,
          delta,
        );
        sat.group.scale.setScalar(curScale);

        const hullMat = sat.hitMesh.material as THREE.MeshPhysicalMaterial;
        const pal = THEME_PALETTE[activeTheme];
        hullMat.emissive.setHex(isFocused ? pal.primary : 0x000000);
        hullMat.emissiveIntensity = isFocused ? 0.48 : 0;
      });

      // Stream 120 packets along curved fiber conduits inward into the unified core
      for (let i = 0; i < packetCount; i++) {
        const pm = packetMeta[i];
        const t = (pm.offset + elapsed * pm.speed * speedMul) % 1;
        const curve = conduitCurves[pm.curveIdx];
        curve.getPointAt(t, _tmpVecA);
        curve.getTangentAt(t, _tmpVecB);
        _dummy.position.copy(_tmpVecA);
        _dummy.lookAt(_tmpVecA.clone().add(_tmpVecB));
        const scale = activeMode === "hyper" ? 1.3 : 1.0;
        _dummy.scale.setScalar(scale);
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
          (obj as THREE.LineSegments).isLineSegments
        ) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material))
            m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });

      dialTex.dispose();
      contactTex.dispose();
      brushedBump.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full min-h-125 lg:min-h-155 bg-[#06080d] rounded-3xl overflow-hidden border border-zinc-800/80 ${className}`}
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
        <div className="absolute inset-0 flex items-center justify-center bg-[#06080d] text-zinc-300 text-sm">
          Restoring 3D hardware acceleration context...
        </div>
      )}

      {/* Collapsible Bottom Control Dock (solid backing, zero WebGL backdrop-blur) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-[calc(100%-1.5rem)] max-w-150">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-t-lg text-[11px] font-medium text-zinc-300 hover:text-white bg-[#101217]/95 border border-b-0 border-zinc-800 transition-colors"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-lime-brand" />
              <span>Show Core Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-lime-brand" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-[#101217]/95 border border-zinc-800 shadow-2xl">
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
                <Atom className="w-3.5 h-3.5" />
                <span>Unified Core</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("explode")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === "explode"
                    ? "bg-amber-brand text-black"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Explode View</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("hyper")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === "hyper"
                    ? "bg-cyan-brand text-black"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Hyperdrive</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
                {(Object.keys(THEME_PALETTE) as ClusterTheme[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    aria-label={`Switch core finish to ${THEME_PALETTE[key].label}`}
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
