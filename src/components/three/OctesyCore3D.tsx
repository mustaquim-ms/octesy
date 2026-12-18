import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Cpu,
  Layers,
  Zap,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export type ClusterMode = 'live' | 'stack' | 'burst';
export type ClusterTheme = 'lime' | 'amber' | 'cyan';

interface OctesyCore3DProps {
  className?: string;
}

const THEME_PALETTE: Record<
  ClusterTheme,
  { label: string; primary: number; secondary: number; css: string }
> = {
  lime: { label: 'Edge Lime', primary: 0x8cc63f, secondary: 0x00d1ff, css: '#8CC63F' },
  amber: { label: 'Security Amber', primary: 0xfdba21, secondary: 0x8cc63f, css: '#FDBA21' },
  cyan: { label: 'Cloud Cyan', primary: 0x00d1ff, secondary: 0xfdba21, css: '#00D1FF' },
};

const TIER_LABELS = [
  'Layer 03 · Client Edge & Spatial Interface Mesh',
  'Layer 02 · Zero-Trust API Gateway & Auth Engine',
  'Layer 01 · Distributed Ledger & Multi-Region DB',
];

// Reusable module-scope math objects (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _rayPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.65);
const _cursorWorld = new THREE.Vector3(0, -1.65, 0);
const _tmpVec = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createCircuitPlateTexture(accentCss: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0e1116';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle micro-grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Precision architectural bus traces
    ctx.strokeStyle = accentCss;
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 2.5;
    const traces = [
      [[64, 64], [192, 64], [240, 112], [448, 112]],
      [[64, 448], [160, 448], [220, 388], [448, 388]],
      [[112, 160], [112, 340], [180, 408]],
      [[400, 160], [400, 310], [330, 380]],
    ];
    traces.forEach((pts) => {
      ctx.beginPath();
      pts.forEach(([x, y], idx) => {
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Solder terminal pads
      ctx.fillStyle = accentCss;
      const first = pts[0];
      const last = pts[pts.length - 1];
      ctx.beginPath();
      ctx.arc(first[0], first[1], 5, 0, Math.PI * 2);
      ctx.arc(last[0], last[1], 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export const OctesyCore3D: React.FC<OctesyCore3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<ClusterMode>('live');
  const themeRef = useRef<ClusterTheme>('lime');
  const resetCountRef = useRef<number>(0);

  const [mode, setMode] = useState<ClusterMode>('live');
  const [theme, setTheme] = useState<ClusterTheme>('lime');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [activeHoverLabel, setActiveHoverLabel] = useState<string>(
    'Move mouse to ripple compute fabric · Hover blades to inspect'
  );

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const handleReset = () => {
    setMode('live');
    setTheme('lime');
    resetCountRef.current += 1;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06070a);
    scene.fog = new THREE.FogExp2(0x06070a, 0.048);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(5.4, 4.1, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Studio IBL Environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // 3-Point Warm/Cool Studio Lighting
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x090d16, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.35);
    keyLight.position.set(6, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -5.5;
    keyLight.shadow.camera.right = 5.5;
    keyLight.shadow.camera.top = 5.5;
    keyLight.shadow.camera.bottom = -5.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const primaryPointLight = new THREE.PointLight(0x8cc63f, 8.0, 14, 1.5);
    primaryPointLight.position.set(0, 1.8, 0);
    scene.add(primaryPointLight);

    const secondaryPointLight = new THREE.PointLight(0x00d1ff, 5.5, 16, 1.6);
    secondaryPointLight.position.set(-4.5, 2.4, 3.5);
    scene.add(secondaryPointLight);

    // Interactive Cursor Follower Light (moves across the 3D scene with mouse!)
    const cursorGlowLight = new THREE.PointLight(0x8cc63f, 5.0, 6.5, 1.5);
    cursorGlowLight.position.set(0, -1.0, 0);
    scene.add(cursorGlowLight);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 5.2;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;

    let userDragging = false;
    let lastResetCount = resetCountRef.current;
    controls.addEventListener('start', () => {
      userDragging = true;
    });
    controls.addEventListener('end', () => {
      userDragging = false;
    });

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const circuitTex = createCircuitPlateTexture('#8CC63F', maxAniso);

    // === 1. MOUSE-REACTIVE ELASTIC COMPUTE MATRIX (TERRAIN FIELD) ===
    const gridSegments = 38;
    const terrainGeo = new THREE.PlaneGeometry(10.5, 10.5, gridSegments, gridSegments);
    terrainGeo.rotateX(-Math.PI / 2);
    const terrainBasePositions = new Float32Array(terrainGeo.attributes.position.array);

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x161b22,
      wireframe: true,
      roughness: 0.4,
      metalness: 0.6,
      transparent: true,
      opacity: 0.55,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.y = -1.68;
    scene.add(terrainMesh);

    // Glowing Cursor Target Ring on the Compute Matrix
    const cursorReticleMat = new THREE.MeshBasicMaterial({
      color: 0x8cc63f,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const cursorReticle = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.34, 48), cursorReticleMat);
    cursorReticle.rotation.x = -Math.PI / 2;
    cursorReticle.position.y = -1.62;
    scene.add(cursorReticle);

    // === 2. COMPOSITE 3-TIER SOFTWARE ARCHITECTURE STACK ===
    const clusterRoot = new THREE.Group();
    scene.add(clusterRoot);

    const plateShape = new THREE.Shape();
    const w = 1.65;
    const rad = 0.22;
    plateShape.moveTo(-w + rad, -w);
    plateShape.lineTo(w - rad, -w);
    plateShape.quadraticCurveTo(w, -w, w, -w + rad);
    plateShape.lineTo(w, w - rad);
    plateShape.quadraticCurveTo(w, w, w - rad, w);
    plateShape.lineTo(-w + rad, w);
    plateShape.quadraticCurveTo(-w, w, -w, w - rad);
    plateShape.lineTo(-w, -w + rad);
    plateShape.quadraticCurveTo(-w, -w, -w + rad, -w);

    const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    plateGeo.center();
    plateGeo.rotateX(Math.PI / 2);

    const aluminumMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1f28,
      roughness: 0.24,
      metalness: 0.9,
      clearcoat: 0.6,
      map: circuitTex,
    });

    const glassPlateMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9f99d,
      metalness: 0.06,
      roughness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 1,
      ior: 1.55,
      thickness: 0.6,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const primaryEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x8cc63f,
      emissive: 0x8cc63f,
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.35,
    });

    const secondaryEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x00d1ff,
      emissive: 0x00d1ff,
      emissiveIntensity: 1.2,
      roughness: 0.25,
      metalness: 0.35,
    });

    const tierGroups: THREE.Group[] = [];
    const tierBaseY = [0.92, 0.0, -0.92];
    const interactiveMeshes: THREE.Object3D[] = [];

    for (let t = 0; t < 3; t++) {
      const tGroup = new THREE.Group();
      tGroup.position.y = tierBaseY[t];

      const plateMat = t === 0 ? glassPlateMat : aluminumMat.clone();
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.castShadow = !isSoftwareGl;
      plate.receiveShadow = !isSoftwareGl;
      plate.layers.enable(1);
      plate.userData = { label: TIER_LABELS[t], tierIndex: t };
      tGroup.add(plate);
      interactiveMeshes.push(plate);

      // Perimeter Neon Bus Trim
      const trimGeo = new THREE.BoxGeometry(3.38, 0.035, 3.38);
      const edgesGeo = new THREE.EdgesGeometry(trimGeo);
      const trimLine = new THREE.LineSegments(
        edgesGeo,
        new THREE.LineBasicMaterial({
          color: t === 0 ? 0x00d1ff : t === 1 ? 0x8cc63f : 0xfdba21,
          transparent: true,
          opacity: 0.78,
        })
      );
      tGroup.add(trimLine);
      trimGeo.dispose();

      clusterRoot.add(tGroup);
      tierGroups.push(tGroup);
    }

    // === 3. SIX INTERACTIVE COMPUTE BLADE MODULES SEATED ON MIDDLE & TOP TIERS ===
    const bladeGeo = new THREE.BoxGeometry(0.62, 0.24, 0.96);
    const bladeCapGeo = new THREE.BoxGeometry(0.56, 0.03, 0.88);
    const bladeConfigs = [
      { pos: [-0.88, 0.18, -0.55], tier: 1, name: 'Zero-Trust Auth Pod · mTLS Token Signer' },
      { pos: [0.0, 0.18, -0.55], tier: 1, name: 'API Mesh Router · Anycast Edge Balancer' },
      { pos: [0.88, 0.18, -0.55], tier: 1, name: 'Threat Telemetry Engine · Real-Time WAF' },
      { pos: [-0.82, 0.18, 0.65], tier: 2, name: 'PostgreSQL Partitioned Ledger · Primary' },
      { pos: [0.82, 0.18, 0.65], tier: 2, name: 'Redis Event Stream · Idempotency Cache' },
      { pos: [0.0, 0.2, 0.0], tier: 0, name: 'Octesy Spatial Runtime · 60fps WebGL Client' },
    ];

    const blades: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      hitMesh: THREE.Mesh;
      index: number;
    }[] = [];

    bladeConfigs.forEach((cfg, idx) => {
      const bGroup = new THREE.Group();
      bGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);

      const bMat = new THREE.MeshPhysicalMaterial({
        color: 0x222732,
        roughness: 0.28,
        metalness: 0.85,
        clearcoat: 0.5,
      });
      const bMesh = new THREE.Mesh(bladeGeo, bMat);
      bMesh.castShadow = !isSoftwareGl;
      bMesh.layers.enable(1);
      bMesh.userData = { label: cfg.name, bladeIndex: idx };
      bGroup.add(bMesh);
      interactiveMeshes.push(bMesh);

      const capMesh = new THREE.Mesh(
        bladeCapGeo,
        idx % 2 === 0 ? primaryEmissiveMat : secondaryEmissiveMat
      );
      capMesh.position.y = 0.135;
      bGroup.add(capMesh);

      tierGroups[cfg.tier].add(bGroup);
      blades.push({
        group: bGroup,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        hitMesh: bMesh,
        index: idx,
      });
    });

    // === 4. VERTICAL STRUCTURAL BUS COLUMNS ===
    const colGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.35, 16);
    const colMat = new THREE.MeshStandardMaterial({
      color: 0x9ca3af,
      metalness: 0.92,
      roughness: 0.18,
    });
    const colOffsets = [
      [-1.42, -1.42],
      [1.42, -1.42],
      [1.42, 1.42],
      [-1.42, 1.42],
    ];
    colOffsets.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(cx, 0, cz);
      clusterRoot.add(col);
    });

    // === 5. CURVED FIBER-OPTIC DATA STREAM SPLINES + 96 ANIMATED DATA PACKETS ===
    const splinePaths: THREE.CatmullRomCurve3[] = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.1, 1.0, -1.1),
        new THREE.Vector3(-1.9, 0.4, -0.5),
        new THREE.Vector3(-1.4, -0.3, 0.6),
        new THREE.Vector3(-0.82, -0.82, 0.65),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.1, 1.0, 1.1),
        new THREE.Vector3(1.9, 0.3, 0.4),
        new THREE.Vector3(1.5, -0.4, -0.6),
        new THREE.Vector3(0.88, -0.82, -0.55),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 1.05, 0.0),
        new THREE.Vector3(0.85, 0.45, 0.95),
        new THREE.Vector3(0.0, 0.05, 0.0),
        new THREE.Vector3(-0.85, -0.45, -0.85),
        new THREE.Vector3(0.0, -0.9, 0.0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.2, 0.95, 1.2),
        new THREE.Vector3(-0.2, 0.5, 1.85),
        new THREE.Vector3(1.2, -0.1, 1.2),
        new THREE.Vector3(0.82, -0.82, 0.65),
      ]),
    ];

    splinePaths.forEach((curve, idx) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.014, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x8cc63f : 0x00d1ff,
        transparent: true,
        opacity: 0.38,
      });
      clusterRoot.add(new THREE.Mesh(tubeGeo, tubeMat));
    });

    const packetCount = 96;
    const packetGeo = new THREE.BoxGeometry(0.075, 0.045, 0.14);
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x8cc63f,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const packetInstances = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
    const packetMeta = Array.from({ length: packetCount }, (_, i) => ({
      splineIdx: i % splinePaths.length,
      offset: (i / packetCount) + Math.random() * 0.1,
      speed: 0.18 + (i % 5) * 0.045,
    }));
    packetInstances.frustumCulled = false;
    packetInstances.computeBoundingSphere();
    clusterRoot.add(packetInstances);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // === MOUSE TRACKING & RAYCASTING ===
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(0, 0);
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let lastRaycast = 0;
    let hoveredBladeIdx = -1;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = true;
      pointerNdc.set(pointerX, pointerY);

      // Project pointer onto terrain plane for real-time vertex ripple
      raycaster.layers.set(0);
      raycaster.setFromCamera(pointerNdc, camera);
      raycaster.ray.intersectPlane(_rayPlane, _cursorWorld);

      // Throttled subsystem hover inspection on Layer 1
      const now = performance.now();
      if (now - lastRaycast < 40) return;
      lastRaycast = now;

      raycaster.layers.set(1);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        setActiveHoverLabel(hitObj.userData.label);
        hoveredBladeIdx =
          typeof hitObj.userData.bladeIndex === 'number' ? hitObj.userData.bladeIndex : -1;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredBladeIdx = -1;
        setActiveHoverLabel('Move mouse to ripple compute fabric · Hover blades to inspect');
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      hoveredBladeIdx = -1;
      setActiveHoverLabel('Move mouse to ripple compute fabric · Hover blades to inspect');
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let stackSpread = 1;
    let currentTheme: ClusterTheme = 'lime';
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
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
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
        camera.position.set(5.4, 4.1, 6.2);
        controls.target.set(0, 0, 0);
      }

      if (currentTheme !== activeTheme) {
        currentTheme = activeTheme;
        const pal = THEME_PALETTE[activeTheme];
        primaryEmissiveMat.color.setHex(pal.primary);
        primaryEmissiveMat.emissive.setHex(pal.primary);
        secondaryEmissiveMat.color.setHex(pal.secondary);
        secondaryEmissiveMat.emissive.setHex(pal.secondary);
        primaryPointLight.color.setHex(pal.primary);
        secondaryPointLight.color.setHex(pal.secondary);
        cursorGlowLight.color.setHex(pal.primary);
        cursorReticleMat.color.setHex(pal.primary);
        packetMat.emissive.setHex(pal.primary);
      }

      // Smoothly animate tier vertical spacing for Stack Layers mode
      const targetSpread = activeMode === 'stack' ? 1.65 : 1.0;
      stackSpread = THREE.MathUtils.damp(stackSpread, targetSpread, 5.5, delta);
      for (let t = 0; t < 3; t++) {
        tierGroups[t].position.y = tierBaseY[t] * stackSpread;
      }

      // Animate interactive cursor reticle & glow light on compute terrain
      const reticleTargetX = pointerActive ? THREE.MathUtils.clamp(_cursorWorld.x, -4.5, 4.5) : Math.cos(elapsed * 0.7) * 2.1;
      const reticleTargetZ = pointerActive ? THREE.MathUtils.clamp(_cursorWorld.z, -4.5, 4.5) : Math.sin(elapsed * 0.7) * 2.1;
      cursorReticle.position.x = THREE.MathUtils.damp(cursorReticle.position.x, reticleTargetX, 10, delta);
      cursorReticle.position.z = THREE.MathUtils.damp(cursorReticle.position.z, reticleTargetZ, 10, delta);
      cursorGlowLight.position.set(cursorReticle.position.x, -1.05, cursorReticle.position.z);

      // Mouse-reactive elastic terrain wave deformation
      const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
      const waveAmp = activeMode === 'burst' ? 0.34 : 0.22;
      const rx = cursorReticle.position.x;
      const rz = cursorReticle.position.z;

      for (let i = 0; i < posAttr.count; i++) {
        const bx = terrainBasePositions[i * 3];
        const bz = terrainBasePositions[i * 3 + 2];
        const dx = bx - rx;
        const dz = bz - rz;
        const distSq = dx * dx + dz * dz;
        const cursorLift = Math.exp(-distSq * 0.45) * (pointerActive ? 0.52 : 0.25);
        const ripple = Math.sin(Math.sqrt(distSq) * 2.2 - elapsed * 3.4 * motionScale) * waveAmp * Math.exp(-distSq * 0.14);
        const ambientWave = Math.sin(bx * 0.75 + elapsed * 1.1) * Math.cos(bz * 0.75 + elapsed * 0.9) * 0.08 * motionScale;
        posAttr.setY(i, cursorLift + ripple + ambientWave);
      }
      posAttr.needsUpdate = true;

      // Mouse parallax tilt on entire software cluster + blade hover levitation
      if (!userDragging && !prefersReduced) {
        clusterRoot.rotation.y = THREE.MathUtils.damp(
          clusterRoot.rotation.y,
          pointerX * 0.35 + Math.sin(elapsed * 0.25) * 0.16,
          4.0,
          delta
        );
        clusterRoot.rotation.x = THREE.MathUtils.damp(
          clusterRoot.rotation.x,
          -pointerY * 0.14,
          4.0,
          delta
        );
      }

      for (let b = 0; b < blades.length; b++) {
        const isHovered = hoveredBladeIdx === b;
        const targetY =
          blades[b].basePos.y +
          (isHovered ? 0.22 : Math.sin(elapsed * 1.8 + b) * 0.025 * motionScale);
        blades[b].group.position.y = THREE.MathUtils.damp(blades[b].group.position.y, targetY, 8, delta);
        const bMat = blades[b].hitMesh.material as THREE.MeshPhysicalMaterial;
        bMat.emissive.setHex(isHovered ? THEME_PALETTE[activeTheme].primary : 0x000000);
        bMat.emissiveIntensity = isHovered ? 0.4 : 0;
      }

      // Stream 96 animated data packets along curved fiber-optic splines
      const speedMul = (activeMode === 'burst' ? 2.4 : 1.0) * motionScale;
      for (let i = 0; i < packetCount; i++) {
        const pm = packetMeta[i];
        const t = (pm.offset + elapsed * pm.speed * speedMul) % 1;
        const curve = splinePaths[pm.splineIdx];
        curve.getPointAt(t, _dummy.position);
        curve.getTangentAt(t, _tmpVec);
        _dummy.lookAt(_dummy.position.clone().add(_tmpVec));
        _dummy.scale.setScalar(activeMode === 'burst' ? 1.25 : 1.0);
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
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });

      circuitTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full min-h-[500px] lg:min-h-[630px] bg-[#06070a] rounded-3xl overflow-hidden border border-zinc-800/80 ${className}`}
      data-inspect="true"
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Minimal Viewport Readout */}
      <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between gap-4 text-xs">
        <span className="font-medium text-zinc-200 truncate">{activeHoverLabel}</span>
        <span className="hidden sm:inline font-mono text-zinc-400 shrink-0">
          {THEME_PALETTE[theme].label}
        </span>
      </div>

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#06070a] text-zinc-300 text-sm">
          Restoring 3D hardware acceleration context...
        </div>
      )}

      {/* Collapsible Bottom Control Dock (solid surface, zero WebGL blur) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-[calc(100%-1.5rem)] max-w-[600px]">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-t-lg text-[11px] font-medium text-zinc-300 hover:text-white bg-[#101217]/95 border border-b-0 border-zinc-800 transition-colors"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#8CC63F]" />
              <span>Show Architecture Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#8CC63F]" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-[#101217]/95 border border-zinc-800 shadow-2xl">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'live'
                    ? 'bg-[#8CC63F] text-black'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Live Cluster</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('stack')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'stack'
                    ? 'bg-[#FDBA21] text-black'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Stack Layers</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('burst')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'burst'
                    ? 'bg-[#00D1FF] text-black'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Traffic Burst</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
                {(Object.keys(THEME_PALETTE) as ClusterTheme[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    aria-label={`Switch cluster accent to ${THEME_PALETTE[key].label}`}
                    title={THEME_PALETTE[key].label}
                    className={`w-4 h-4 rounded-full transition-transform ${
                      theme === key ? 'scale-115 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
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
