"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Expand, Grid3x3, RotateCcw } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

export interface StlAssemblyPart {
  url: string;
  matrix: number[];
}

export interface StlModelViewerProps {
  url: string;
  label: string;
  repoPath: string;
  parts?: StlAssemblyPart[];
}

export function StlModelViewer({ url, label, repoPath, parts }: StlModelViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const initialCameraPosRef = useRef<THREE.Vector3>(new THREE.Vector3(140, 110, 140));
  const initialTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const explodeTargetsRef = useRef<
    { mesh: THREE.Mesh; basePos: THREE.Vector3; dir: THREE.Vector3 }[]
  >([]);

  const [wireframe, setWireframe] = useState(false);
  const [explodePct, setExplodePct] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorReason, setErrorReason] = useState<string>("");

  const handleResetView = useCallback(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.copy(initialCameraPosRef.current);
    controls.target.copy(initialTargetRef.current);
    controls.update();
  }, []);

  const handleExplodeChange = useCallback((pct: number) => {
    setExplodePct(pct);
    const factor = (pct / 100) * 0.65;
    for (const item of explodeTargetsRef.current) {
      item.mesh.position
        .copy(item.basePos)
        .addScaledVector(item.dir, factor);
    }
  }, []);

  const handleToggleWireframe = useCallback(() => {
    setWireframe((prev) => {
      const next = !prev;
      if (materialRef.current) {
        materialRef.current.wireframe = next;
        materialRef.current.needsUpdate = true;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    const loadedGeometries: THREE.BufferGeometry[] = [];
    let material: THREE.MeshStandardMaterial | null = null;
    let gridHelper: THREE.GridHelper | null = null;
    let controls: OrbitControls | null = null;
    let resizeObserver: ResizeObserver | null = null;

    setStatus("loading");
    setErrorReason("");

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 360;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#081426");

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 5000);
      camera.position.copy(initialCameraPosRef.current);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = true;
      controls.enableZoom = true;
      controlsRef.current = controls;

      // Studio lighting for metallic teal/silver CAD mesh
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
      scene.add(ambientLight);

      const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0b1f3a, 0.65);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
      keyLight.position.set(120, 200, 160);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x5eead4, 0.55);
      rimLight.position.set(-140, 80, -120);
      scene.add(rimLight);

      gridHelper = new THREE.GridHelper(220, 22, 0x0f766e, 0x1e3a5f);
      scene.add(gridHelper);

      const loader = new STLLoader();

      const finalizeSceneObject = (obj: THREE.Object3D) => {
        const box = new THREE.Box3().setFromObject(obj);
        const center = new THREE.Vector3();
        const size = new THREE.Vector3();
        box.getCenter(center);
        box.getSize(size);

        const rawMaxDim = Math.max(size.x, size.y, size.z, 0.001);
        const normScale = 100 / rawMaxDim;

        const wrapper = new THREE.Group();
        obj.position.set(-center.x, -box.min.y, -center.z);
        wrapper.add(obj);
        wrapper.scale.setScalar(normScale);
        scene.add(wrapper);

        const normBox = new THREE.Box3().setFromObject(wrapper);
        const normSize = new THREE.Vector3();
        normBox.getSize(normSize);

        const maxDim = Math.max(normSize.x, normSize.y, normSize.z, 100);
        const dist = maxDim * 1.55;
        const targetY = normSize.y * 0.45;
        initialTargetRef.current.set(0, targetY, 0);
        initialCameraPosRef.current.set(dist * 0.85, dist * 0.6, dist * 0.85);

        camera.position.copy(initialCameraPosRef.current);
        camera.near = Math.max(0.05, maxDim * 0.005);
        camera.far = Math.max(2000, maxDim * 25);
        camera.updateProjectionMatrix();

        if (controls) {
          controls.target.copy(initialTargetRef.current);
          controls.update();
        }
        setStatus("ready");
      };

      if (parts && parts.length > 0) {
        material = new THREE.MeshStandardMaterial({
          color: 0x5eead4,
          metalness: 0.25,
          roughness: 0.45,
          side: THREE.DoubleSide,
          wireframe: false,
        });
        materialRef.current = material;

        const uniqueUrls = Array.from(new Set(parts.map((p) => p.url)));
        Promise.all(
          uniqueUrls.map(
            (partUrl) =>
              new Promise<[string, THREE.BufferGeometry]>((resolve, reject) => {
                loader.load(
                  withBasePath(partUrl),
                  (geo) => resolve([partUrl, geo]),
                  undefined,
                  () => reject(new Error(`Failed to load ${partUrl}`))
                );
              })
          )
        )
          .then((entries) => {
            if (disposed) {
              entries.forEach(([, g]) => g.dispose());
              return;
            }
            const geoMap = new Map<string, THREE.BufferGeometry>();
            for (const [u, g] of entries) {
              g.computeVertexNormals();
              loadedGeometries.push(g);
              geoMap.set(u, g);
            }

            const assemblyGroup = new THREE.Group();
            assemblyGroup.rotation.x = -Math.PI / 2;
            const partRecords: { mesh: THREE.Mesh; basePos: THREE.Vector3; centerOffset: THREE.Vector3 }[] = [];

            for (const part of parts) {
              const g = geoMap.get(part.url);
              if (!g || part.matrix.length !== 16) continue;
              const mesh = new THREE.Mesh(g, material!);
              mesh.frustumCulled = false;
              const m = new THREE.Matrix4();
              m.set(
                part.matrix[0], part.matrix[1], part.matrix[2], part.matrix[3],
                part.matrix[4], part.matrix[5], part.matrix[6], part.matrix[7],
                part.matrix[8], part.matrix[9], part.matrix[10], part.matrix[11],
                part.matrix[12], part.matrix[13], part.matrix[14], part.matrix[15]
              );
              mesh.applyMatrix4(m);
              const partBox = new THREE.Box3().setFromObject(mesh);
              const partCenter = new THREE.Vector3();
              partBox.getCenter(partCenter);
              partRecords.push({
                mesh,
                basePos: mesh.position.clone(),
                centerOffset: partCenter,
              });
              assemblyGroup.add(mesh);
            }

            const assemblyBox = new THREE.Box3().setFromObject(assemblyGroup);
            const assemblyCenterLocal = new THREE.Vector3();
            assemblyBox.getCenter(assemblyCenterLocal);
            // Compute centroid in assemblyGroup local space for clean radial explosion
            const localCentroid = new THREE.Vector3();
            if (partRecords.length > 0) {
              for (const rec of partRecords) {
                localCentroid.add(rec.centerOffset);
              }
              localCentroid.divideScalar(partRecords.length);
            }
            explodeTargetsRef.current = partRecords.map((rec) => ({
              mesh: rec.mesh,
              basePos: rec.basePos,
              dir: rec.centerOffset.clone().sub(localCentroid),
            }));

            finalizeSceneObject(assemblyGroup);
          })
          .catch(() => {
            if (disposed) return;
            setStatus("error");
            setErrorReason("Unable to load full 3D assembly meshes.");
          });
      } else {
        loader.load(
          withBasePath(url),
          (loadedGeometry) => {
            if (disposed) {
              loadedGeometry.dispose();
              return;
            }

            geometry = loadedGeometry;
            geometry.computeVertexNormals();
            loadedGeometries.push(geometry);

            material = new THREE.MeshStandardMaterial({
              color: 0x5eead4,
              metalness: 0.25,
              roughness: 0.45,
              side: THREE.DoubleSide,
              wireframe: false,
            });
            materialRef.current = material;

            const mesh = new THREE.Mesh(geometry, material);
            mesh.frustumCulled = false;
            finalizeSceneObject(mesh);
          },
          undefined,
          () => {
            if (disposed) return;
            setStatus("error");
            setErrorReason("Unable to load STL geometry from asset path.");
          }
        );
      }

      const updateSize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w <= 0 || h <= 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(container);
      } else {
        window.addEventListener("resize", updateSize);
      }

      const animate = () => {
        if (disposed) return;
        animationFrameId = window.requestAnimationFrame(animate);
        controls?.update();
        renderer?.render(scene, camera);
      };
      animate();
    } catch {
      queueMicrotask(() => {
        if (disposed) return;
        setStatus("error");
        setErrorReason("WebGL 3D rendering is unavailable in this browser environment.");
      });
    }

    return () => {
      disposed = true;
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
      }
      resizeObserver?.disconnect();
      controls?.dispose();
      geometry?.dispose();
      loadedGeometries.forEach((g) => g.dispose());
      material?.dispose();
      gridHelper?.geometry.dispose();
      if (Array.isArray(gridHelper?.material)) {
        gridHelper.material.forEach((m) => m.dispose());
      } else {
        gridHelper?.material.dispose();
      }
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      explodeTargetsRef.current = [];
    };
  }, [url, parts]);

  return (
    <div className="overflow-hidden rounded border border-[#1E3A5F] bg-[#081426] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Box className="h-4 w-4 text-[#5EEAD4]" />
          <span className="font-mono-tech text-xs font-medium text-slate-100">{label}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {parts && parts.length > 1 ? (
            <label className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-slate-200">
              <Expand className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
              <span>Explode</span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={explodePct}
                disabled={status !== "ready"}
                onChange={(e) => handleExplodeChange(Number(e.target.value))}
                aria-label="Exploded assembly view percentage"
                className="h-1.5 w-20 accent-[#2DD4BF] disabled:opacity-40"
              />
              <span className="w-8 text-right text-[#5EEAD4]">{explodePct}%</span>
            </label>
          ) : null}
          <button
            type="button"
            onClick={handleToggleWireframe}
            aria-pressed={wireframe}
            disabled={status !== "ready"}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono-tech text-[11px] font-medium transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
              wireframe
                ? "border-[#0F766E] bg-[#0F766E] text-white"
                : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            <Grid3x3 className="h-3.5 w-3.5" />
            Wireframe
          </button>
          <button
            type="button"
            onClick={handleResetView}
            disabled={status !== "ready"}
            className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-slate-200 transition-colors hover:bg-white/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset View
          </button>
        </div>
      </div>

      <div className="relative h-[280px] w-full sm:h-[360px]">
        <div
          ref={containerRef}
          aria-label={`Interactive 3D CAD viewer for ${label}`}
          className="h-full w-full"
        />

        {status === "loading" ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#081426]/80">
            <span className="font-mono-tech text-xs text-[#5EEAD4]">
              Loading 3D STL geometry...
            </span>
          </div>
        ) : null}

        {status === "error" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#081426] p-6 text-center">
            <Box className="mb-2 h-7 w-7 text-[#5EEAD4]" />
            <p className="text-sm font-medium text-slate-100">
              3D CAD Preview Unavailable
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-300">
              {errorReason || "WebGL context could not be initialized."}
            </p>
            <p className="mt-3 rounded border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-[#5EEAD4]">
              {repoPath}
            </p>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2 font-mono-tech text-[11px] text-slate-300">
        <span>Drag: Rotate · Right-Drag: Pan · Scroll: Zoom</span>
        <span className="truncate text-slate-400">{repoPath}</span>
      </div>
    </div>
  );
}
