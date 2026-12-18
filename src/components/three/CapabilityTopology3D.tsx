import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CapabilityPillar } from '../../data/octesyData';

interface CapabilityTopology3DProps {
  activePillar: CapabilityPillar['id'];
}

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

export const CapabilityTopology3D: React.FC<CapabilityTopology3DProps> = ({ activePillar }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const pillarRef = useRef<CapabilityPillar['id']>(activePillar);
  const [hoveredLayer, setHoveredLayer] = useState<string>('Hover architectural layer to inspect');

  useEffect(() => {
    pillarRef.current = activePillar;
  }, [activePillar]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090a0d);
    scene.fog = new THREE.FogExp2(0x090a0d, 0.055);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(3.4, 2.7, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.75);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff7ed, 2.1);
    key.position.set(4, 6, 4);
    scene.add(key);

    const accentLight = new THREE.PointLight(0x8cc63f, 5.5, 14, 1.5);
    accentLight.position.set(-3, 2, -2);
    scene.add(accentLight);

    // Modular 4-Layer Architectural Stack (morphs smoothly per capability pillar)
    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    const layerDefs = [
      { name: 'Edge Ingress & WAF Perimeter', color: 0x8cc63f, yBase: 1.05 },
      { name: 'Zero-Trust Auth & Policy Mesh', color: 0xfdba21, yBase: 0.35 },
      { name: 'Distributed Compute & API Core', color: 0x00d1ff, yBase: -0.35 },
      { name: 'Encrypted Storage & Telemetry', color: 0x93d64c, yBase: -1.05 },
    ];

    const layerMeshes: THREE.Mesh[] = [];
    const plateShape = new THREE.Shape();
    const s = 1.08;
    const rad = 0.14;
    plateShape.moveTo(-s + rad, -s);
    plateShape.lineTo(s - rad, -s);
    plateShape.quadraticCurveTo(s, -s, s, -s + rad);
    plateShape.lineTo(s, s - rad);
    plateShape.quadraticCurveTo(s, s, s - rad, s);
    plateShape.lineTo(-s + rad, s);
    plateShape.quadraticCurveTo(-s, s, -s, s - rad);
    plateShape.lineTo(-s, -s + rad);
    plateShape.quadraticCurveTo(-s, -s, -s + rad, -s);

    const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    plateGeo.center();

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x161920,
      roughness: 0.32,
      metalness: 0.85,
      clearcoat: 0.5,
    });

    layerDefs.forEach((def, idx) => {
      const mat = frameMat.clone();
      const mesh = new THREE.Mesh(plateGeo, mat);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = def.yBase;
      mesh.userData = { layerName: def.name, baseColor: def.color, index: idx };
      mesh.layers.enable(1);

      // Edge accent trim strip
      const trimGeo = new THREE.BoxGeometry(2.26, 2.26, 0.03);
      const trimMat = new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: def.color,
        emissiveIntensity: 0.85,
        roughness: 0.3,
      });
      const trim = new THREE.Mesh(trimGeo, trimMat);
      mesh.add(trim);

      stackGroup.add(mesh);
      layerMeshes.push(mesh);
    });

    // Vertical Data Bus Pillars connecting layers
    const pillarGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.6, 12);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const corners = [
      [-0.85, -0.85],
      [0.85, -0.85],
      [0.85, 0.85],
      [-0.85, 0.85],
    ];
    corners.forEach(([cx, cz]) => {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(cx, 0, cz);
      stackGroup.add(p);
    });

    // Raycaster on Layer 1 (throttled)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2(-99, -99);
    let lastRaycast = 0;
    let activeHoverIdx = -1;

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(layerMeshes, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        activeHoverIdx = hitMesh.userData.index;
        setHoveredLayer(hitMesh.userData.layerName);
      } else {
        activeHoverIdx = -1;
        setHoveredLayer('Hover architectural layer to inspect');
      }
    };

    const handlePointerLeave = () => {
      activeHoverIdx = -1;
      setHoveredLayer('Hover architectural layer to inspect');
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
      const currentPillar = pillarRef.current;

      // Color target based on active pillar
      const accentHex =
        currentPillar === 'security'
          ? 0x8cc63f
          : currentPillar === 'cloud'
          ? 0xfdba21
          : currentPillar === 'saas'
          ? 0x00d1ff
          : 0x93d64c;
      accentLight.color.setHex(accentHex);

      // Smoothly morph stack orientation & layer spacing per pillar
      const targetRotY =
        currentPillar === 'security'
          ? elapsed * 0.28
          : currentPillar === 'cloud'
          ? elapsed * 0.28 + Math.PI / 4
          : currentPillar === 'saas'
          ? elapsed * 0.28 + Math.PI / 2
          : elapsed * 0.28 + (Math.PI * 3) / 4;

      stackGroup.rotation.y = THREE.MathUtils.damp(stackGroup.rotation.y, targetRotY, 4.5, delta);

      const spread =
        currentPillar === 'cloud' ? 1.25 : currentPillar === 'saas' ? 1.0 : currentPillar === 'mobile' ? 0.78 : 1.12;

      layerMeshes.forEach((mesh, idx) => {
        const targetY = layerDefs[idx].yBase * spread;
        const hoverShift = activeHoverIdx === idx ? 0.24 : 0;
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 5.5, delta);
        mesh.position.x = THREE.MathUtils.damp(mesh.position.x, hoverShift, 6.0, delta);

        const targetScale =
          currentPillar === 'mobile' && (idx === 0 || idx === 3)
            ? 0.78
            : activeHoverIdx === idx
            ? 1.06
            : 1.0;
        const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 6.0, delta);
        mesh.scale.set(nextScale, nextScale, 1);
      });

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
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] rounded-3xl overflow-hidden bg-[#090a0d] border border-zinc-800">
      <div ref={mountRef} className="w-full h-full" />
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#090a0d]/90 border border-zinc-800 text-xs">
        <span className="text-zinc-300 font-medium truncate">{hoveredLayer}</span>
        <span className="font-mono text-[#8CC63F] shrink-0 ml-3 uppercase">
          {activePillar}
        </span>
      </div>
    </div>
  );
};
