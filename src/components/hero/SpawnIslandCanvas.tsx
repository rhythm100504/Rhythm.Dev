"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function makePixelTexture(
  baseColors: string[],
  size = 8
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (x * 7 + y * 13 + x * y) % baseColors.length;
        ctx.fillStyle = baseColors[idx];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function SpawnIslandCanvas({ isDay = false }: { isDay?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const isDayRef = useRef(isDay);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    isDayRef.current = isDay;
    if (sceneRef.current?.fog instanceof THREE.FogExp2) {
      sceneRef.current.fog.color.setHex(isDay ? 0x7cc6fa : 0x0d2744);
    }
  }, [isDay]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isDayRef.current ? 0x7cc6fa : 0x0d2744, 0.022);
    sceneRef.current = scene;

    const isMobile = width < 768;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    const baseCamPos = isMobile
      ? new THREE.Vector3(11.5, 8.2, 16.5)
      : new THREE.Vector3(10.5, 6.8, 13.8);
    camera.position.copy(baseCamPos);
    camera.lookAt(isMobile ? 0 : -1.2, 1.0, 0);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe4b5, 2.2);
    sunLight.position.set(14, 18, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 45;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 0.65);
    rimLight.position.set(-12, -4, -10);
    scene.add(rimLight);

    const grassTex = makePixelTexture(["#34D399", "#10B981", "#22C55E", "#059669"]);
    const dirtTex = makePixelTexture(["#784B2A", "#6B4226", "#855635", "#5B371E"]);
    const stoneTex = makePixelTexture(["#64748B", "#475569", "#526071", "#334155"]);
    const woodTex = makePixelTexture(["#92400E", "#78350F", "#B45309", "#6C320D"]);
    const plankTex = makePixelTexture(["#D97706", "#B45309", "#CA8A04", "#A16207"]);
    const leafTex = makePixelTexture(["#16A34A", "#15803D", "#22C55E", "#166534"]);

    const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 });
    const dirtMat = new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 0.92 });
    const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.9 });
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.88 });
    const plankMat = new THREE.MeshStandardMaterial({ map: plankTex, roughness: 0.82 });
    const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, roughness: 0.85 });
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.85,
      roughness: 0.15,
    });

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);

    const islandGroup = new THREE.Group();
    if (!isMobile) {
      islandGroup.position.x = 2.4;
    }
    scene.add(islandGroup);

    const addBlock = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      sx = 1,
      sy = 1,
      sz = 1
    ) => {
      const m = new THREE.Mesh(boxGeo, mat);
      m.position.set(x, y, z);
      if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    for (let x = -3; x <= 3; x++) {
      for (let z = -3; z <= 3; z++) {
        const dist = Math.hypot(x, z);
        if (dist > 3.7) continue;

        const topY = x <= -1 && z <= 0 && dist < 2.6 ? 1 : 0;
        const isWaterChannel = x >= 1 && z === 1 && topY === 0;

        addBlock(islandGroup, x, topY, z, isWaterChannel ? waterMat : grassMat);
        if (topY === 1) {
          addBlock(islandGroup, x, 0, z, dirtMat);
        }

        if (dist < 3.2) {
          addBlock(islandGroup, x, -1, z, dirtMat);
        }

        const depth = Math.max(0, Math.round(4.1 - dist * 1.15));
        for (let dy = 2; dy <= depth; dy++) {
          addBlock(islandGroup, x, -dy, z, stoneMat);
        }
      }
    }

    for (let x = -2; x <= 0; x++) {
      for (let z = -2; z <= 0; z++) {
        const isEdge = x === -2 || x === 0 || z === -2 || z === 0;
        if (isEdge) {
          const isFrontWindow = z === 0 && x === -1;
          addBlock(islandGroup, x, 2, z, isFrontWindow ? lanternMat : plankMat);
          addBlock(islandGroup, x, 3, z, plankMat);
        }
      }
    }
    for (let x = -2; x <= 0; x++) {
      for (let z = -2; z <= 0; z++) {
        addBlock(islandGroup, x, 4, z, woodMat);
      }
    }
    addBlock(islandGroup, -1, 4.7, -1, woodMat, 1.4, 0.5, 2.6);

    const buildTree = (tx: number, ty: number, tz: number, height: number) => {
      for (let i = 1; i <= height; i++) {
        addBlock(islandGroup, tx, ty + i, tz, woodMat);
      }
      const crownY = ty + height;
      for (let lx = -1; lx <= 1; lx++) {
        for (let lz = -1; lz <= 1; lz++) {
          addBlock(islandGroup, tx + lx, crownY, tz + lz, leafMat);
          if (Math.abs(lx) + Math.abs(lz) <= 1) {
            addBlock(islandGroup, tx + lx, crownY + 1, tz + lz, leafMat);
          }
        }
      }
      addBlock(islandGroup, tx, crownY + 2, tz, leafMat);
    };
    buildTree(-2, 0, 2, 2);
    buildTree(2, 0, -2, 3);

    const waterfallDrops: THREE.Mesh[] = [];
    for (let i = 0; i < 12; i++) {
      const drop = addBlock(islandGroup, 3.35, 0 - i * 0.55, 1, waterMat, 0.72, 0.52, 0.86);
      drop.castShadow = false;
      waterfallDrops.push(drop);
    }

    const avatarGroup = new THREE.Group();
    avatarGroup.position.set(0.4, 0.5, 2.2);
    avatarGroup.rotation.y = 0.25;
    islandGroup.add(avatarGroup);

    const { palette } = profile.avatar;
    const jacketMat = new THREE.MeshStandardMaterial({ color: palette.jacket });
    const skinMat = new THREE.MeshStandardMaterial({ color: palette.skin });
    const hairMat = new THREE.MeshStandardMaterial({ color: palette.hair });
    const pantsMat = new THREE.MeshStandardMaterial({ color: "#1E293B" });

    addBlock(avatarGroup, -0.16, 0.35, 0, pantsMat, 0.28, 0.7, 0.28);
    addBlock(avatarGroup, 0.16, 0.35, 0, pantsMat, 0.28, 0.7, 0.28);
    addBlock(avatarGroup, 0, 1.05, 0, jacketMat, 0.62, 0.72, 0.34);
    addBlock(avatarGroup, -0.45, 1.05, 0, jacketMat, 0.24, 0.68, 0.26);
    addBlock(avatarGroup, 0.45, 1.05, 0, jacketMat, 0.24, 0.68, 0.26);
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.72, 0);
    avatarGroup.add(headGroup);
    addBlock(headGroup, 0, 0, 0, skinMat, 0.56, 0.56, 0.56);
    addBlock(headGroup, 0, 0.2, -0.02, hairMat, 0.6, 0.24, 0.6);

    const satellites: { mesh: THREE.Group; baseY: number; speed: number; phase: number }[] = [];
    const createSatellite = (
      sx: number,
      sy: number,
      sz: number,
      scale: number,
      phase: number
    ) => {
      const g = new THREE.Group();
      g.position.set(sx, sy, sz);
      g.scale.setScalar(scale);
      addBlock(g, 0, 0, 0, grassMat);
      addBlock(g, 1, 0, 0, grassMat);
      addBlock(g, 0, -1, 0, stoneMat);
      islandGroup.add(g);
      satellites.push({ mesh: g, baseY: sy, speed: 1.1 + phase * 0.2, phase });
    };
    createSatellite(-5.2, 0.6, -2.2, 0.85, 0.4);
    createSatellite(5.4, 1.4, -3.1, 0.75, 1.7);
    createSatellite(-4.4, -2.1, 3.2, 0.65, 2.6);

    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.72,
      roughness: 1,
    });
    const clouds: { mesh: THREE.Group; baseX: number; speed: number }[] = [];
    const addCloud = (cx: number, cy: number, cz: number, speed: number) => {
      const c = new THREE.Group();
      c.position.set(cx, cy, cz);
      addBlock(c, 0, 0, 0, cloudMat, 3.2, 0.55, 1.4);
      addBlock(c, 1.1, 0.3, 0.2, cloudMat, 1.6, 0.45, 1.1);
      scene.add(c);
      clouds.push({ mesh: c, baseX: cx, speed });
    };
    addCloud(-7, 5.2, -7, 0.25);
    addCloud(6, 6.4, -9, 0.18);
    addCloud(1, 3.8, -11, 0.22);

    let mouseX = 0;
    let mouseY = 0;
    let isInView = true;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        islandGroup.position.y = Math.sin(t * 0.8) * 0.18;
        headGroup.rotation.y = Math.sin(t * 0.9) * 0.22;
        avatarGroup.position.y = 0.5 + Math.sin(t * 2.2) * 0.03;

        waterfallDrops.forEach((drop, idx) => {
          const offset = (t * 2.4 + idx * 0.55) % 6.6;
          drop.position.y = 0.1 - offset;
          drop.position.x = 3.35 + offset * 0.03;
        });

        satellites.forEach((sat) => {
          sat.mesh.position.y = sat.baseY + Math.sin(t * sat.speed + sat.phase) * 0.28;
        });

        clouds.forEach((cl) => {
          cl.mesh.position.x = cl.baseX + Math.sin(t * cl.speed) * 2.4;
        });

        camera.position.x += (baseCamPos.x + mouseX * 0.85 - camera.position.x) * 0.04;
        camera.position.y += (baseCamPos.y - mouseY * 0.55 - camera.position.y) * 0.04;
        camera.lookAt(isMobile ? 0 : -1.2, 1.0, 0);
      }

      renderer?.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame();
    } else {
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (isInView) {
          renderFrame();
        }
      };
      raf = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      boxGeo.dispose();
      [grassTex, dirtTex, stoneTex, woodTex, plankTex, leafTex].forEach((t) =>
        t.dispose()
      );
      [
        grassMat,
        dirtMat,
        stoneMat,
        woodMat,
        plankMat,
        leafMat,
        lanternMat,
        waterMat,
        jacketMat,
        skinMat,
        hairMat,
        pantsMat,
        cloudMat,
      ].forEach((m) => m.dispose());
      sceneRef.current = null;
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-end pr-8 opacity-80">
        <div className="h-72 w-72 rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 via-sky-500/15 to-slate-900/60 blur-sm" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}
