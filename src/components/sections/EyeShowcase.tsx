"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { HudFrame } from "@/components/ui/HudFrame";

export function EyeShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Telemetry states for HUD overlay
  const [pitch, setPitch] = useState(0);
  const [yaw, setYaw] = useState(0);
  const [dilation, setDilation] = useState(100);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lockStatus, setLockStatus] = useState("SEARCHING");
  const [pulseIntensity, setPulseIntensity] = useState(1.0);

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // --- SETUP SCENE, CAMERA, RENDERER ---
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    // --- PROCEDURAL TEXTURES ---

    // 1. Iris Texture Generator
    const createIrisTexture = (): THREE.CanvasTexture => {
      const size = 512;
      const cv = document.createElement("canvas");
      cv.width = size;
      cv.height = size;
      const ctx = cv.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(cv);

      // Radial base gradient
      const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
      grad.addColorStop(0, "#000000");       // Pupil boundary
      grad.addColorStop(0.12, "#1a0800");    // Deep crimson/bronze border
      grad.addColorStop(0.25, "#d4a22f");    // Golden primary
      grad.addColorStop(0.55, "#f4c65e");    // Bright golden-yellow
      grad.addColorStop(0.78, "#875e11");    // Darker gold ring
      grad.addColorStop(0.92, "#1f1503");    // Outer border transition
      grad.addColorStop(1.0, "#000000");     // Outer black ring
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.fill();

      // Fine radial muscle fibers
      ctx.strokeStyle = "#ffe29c";
      ctx.lineWidth = 1;
      for (let i = 0; i < 400; i++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 40 + Math.random() * 160;
        const startRadius = 60 + Math.random() * 30;
        const startX = size / 2 + Math.cos(angle) * startRadius;
        const startY = size / 2 + Math.sin(angle) * startRadius;
        const endX = size / 2 + Math.cos(angle) * (startRadius + len);
        const endY = size / 2 + Math.sin(angle) * (startRadius + len);

        ctx.globalAlpha = 0.08 + Math.random() * 0.35;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      // Tech HUD lines embedded in iris
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = "#d4a22f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 115, 0, Math.PI * 2);
      ctx.stroke();

      // Dashed alignment ticks
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 12]);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 175, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 210, 0, Math.PI * 2);
      ctx.stroke();

      const texture = new THREE.CanvasTexture(cv);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    };

    // 2. Sclera (Eyeball Shell) Circuit Texture Generator
    const createScleraTexture = (): THREE.CanvasTexture => {
      const w = 1024;
      const h = 512;
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(cv);

      // Base cybermetal color
      ctx.fillStyle = "#111113";
      ctx.fillRect(0, 0, w, h);

      // Dark circuit grid
      ctx.strokeStyle = "#27272a";
      ctx.lineWidth = 1;
      const grid = 32;
      for (let x = 0; x < w; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Circuit board paths (gold accent color)
      ctx.strokeStyle = "rgba(212, 162, 47, 0.4)";
      ctx.fillStyle = "rgba(212, 162, 47, 0.6)";
      ctx.lineWidth = 1.5;

      for (let i = 0; i < 28; i++) {
        let x = Math.floor(Math.random() * (w / grid)) * grid;
        let y = Math.floor(Math.random() * (h / grid)) * grid;

        ctx.beginPath();
        ctx.moveTo(x, y);
        
        // Draw 3-step paths
        for (let j = 0; j < 3; j++) {
          const dir = Math.floor(Math.random() * 4);
          if (dir === 0) x += grid;
          else if (dir === 1) x -= grid;
          else if (dir === 2) y += grid;
          else y -= grid;
          ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Terminal node dot
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      const texture = new THREE.CanvasTexture(cv);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    };

    const irisTex = createIrisTexture();
    const scleraTex = createScleraTexture();

    // --- EYEBALL ASSEMBLY ---
    const eyeballGroup = new THREE.Group();
    scene.add(eyeballGroup);

    // 1. Sclera Mesh
    const scleraGeo = new THREE.SphereGeometry(2.0, 64, 64);
    const scleraMat = new THREE.MeshStandardMaterial({
      map: scleraTex,
      roughness: 0.35,
      metalness: 0.8,
      bumpMap: scleraTex,
      bumpScale: 0.03,
    });
    const scleraMesh = new THREE.Mesh(scleraGeo, scleraMat);
    // Align sphere so its pole (default texture mapping source) faces forward (Z-axis)
    scleraMesh.rotation.y = -Math.PI / 2;
    eyeballGroup.add(scleraMesh);

    // 2. Iris Mesh (Recessed circle geometry positioned on the front surface of the sphere)
    // At z=1.75 on a sphere of radius 2.0, the iris radius is sqrt(2.0^2 - 1.75^2) = ~0.96.
    const irisGeo = new THREE.CircleGeometry(0.96, 64);
    const irisMat = new THREE.MeshStandardMaterial({
      map: irisTex,
      roughness: 0.1,
      metalness: 0.1,
      emissive: new THREE.Color(0xd4a22f),
      emissiveMap: irisTex,
      emissiveIntensity: 1.4,
    });
    const irisMesh = new THREE.Mesh(irisGeo, irisMat);
    irisMesh.position.set(0, 0, 1.75);
    eyeballGroup.add(irisMesh);

    // 3. Pupil Mesh (Recessed slightly in front of the Iris)
    const pupilGeo = new THREE.CircleGeometry(0.38, 32);
    const pupilMat = new THREE.MeshBasicMaterial({
      color: 0x070708,
    });
    const pupilMesh = new THREE.Mesh(pupilGeo, pupilMat);
    pupilMesh.position.set(0, 0, 1.76);
    eyeballGroup.add(pupilMesh);

    // 4. Cornea Mesh (Glassy shell enclosing the eyeball)
    const corneaGeo = new THREE.SphereGeometry(2.02, 64, 64);
    const corneaMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.96,
      ior: 1.45,
      thickness: 0.15,
      specularIntensity: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const corneaMesh = new THREE.Mesh(corneaGeo, corneaMat);
    eyeballGroup.add(corneaMesh);

    // --- ORBITING HUD RINGS (OUTSIDE EYE) ---
    const hudGroup = new THREE.Group();
    scene.add(hudGroup);

    // Dynamic Scanning Rings
    const ring1Geo = new THREE.RingGeometry(2.4, 2.44, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xd4a22f,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2;
    hudGroup.add(ring1);

    const ring2Geo = new THREE.RingGeometry(2.65, 2.68, 64, 1, 0, Math.PI * 1.4);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xd4a22f,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 4;
    hudGroup.add(ring2);

    // Dashed Outer Laser Ring
    const ring3Geo = new THREE.RingGeometry(2.9, 2.915, 64);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.x = -Math.PI / 6;
    hudGroup.add(ring3);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.0);
    mainLight.position.set(6, 6, 8);
    scene.add(mainLight);

    // Golden accent glow spotlight on iris
    const spotlight = new THREE.SpotLight(0xd4a22f, 8.0, 12, Math.PI / 6, 0.5, 1);
    spotlight.position.set(0, 0, 5);
    spotlight.target = eyeballGroup;
    scene.add(spotlight);

    // Dynamic light that tracks the mouse cursor to cast specular highlight reflections on the cornea glass
    const mousePointLight = new THREE.PointLight(0xffffff, 4.0, 10);
    mousePointLight.position.set(0, 0, 4);
    scene.add(mousePointLight);

    // --- INTERACTIVE SYSTEM & MOUSE TRACKING ---
    let mouseX = 0;
    let mouseY = 0;
    let isMouseActive = false;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let lastMouseMoveTime = Date.now();

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseMoveTime = Date.now();
      isMouseActive = true;
      setLockStatus("LOCKED");

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalise coords between -1 and 1
      mouseX = (x / rect.width) * 2 - 1;
      mouseY = -(y / rect.height) * 2 + 1;

      setMousePos({ x: parseFloat(mouseX.toFixed(3)), y: parseFloat(mouseY.toFixed(3)) });

      // Highlight point light position tracker
      mousePointLight.position.x = mouseX * 3.5;
      mousePointLight.position.y = mouseY * 3.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- ANIMATION / RENDER LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;
    let isVisible = true;

    // Use IntersectionObserver to stop rendering when not visible (CPU/GPU saving)
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Idle drifting if mouse hasn't moved recently
      if (Date.now() - lastMouseMoveTime > 2500) {
        isMouseActive = false;
        setLockStatus("STANDBY");
        // Slow organic wandering
        mouseX = Math.sin(elapsedTime * 0.6) * 0.45;
        mouseY = Math.cos(elapsedTime * 0.4) * 0.25;

        // Animate specular highlight slowly in circle during idle
        mousePointLight.position.x = Math.sin(elapsedTime) * 2;
        mousePointLight.position.y = Math.cos(elapsedTime) * 2;
      }

      // Calculate eyeball rotation targets
      // Max rotation limits: Yaw ± 0.55 rad (31°), Pitch ± 0.45 rad (25°)
      targetRotationY = mouseX * 0.55;
      targetRotationX = mouseY * 0.45;

      // Smooth interpolation (lerp)
      eyeballGroup.rotation.y += (targetRotationY - eyeballGroup.rotation.y) * 0.085;
      eyeballGroup.rotation.x += (targetRotationX - eyeballGroup.rotation.x) * 0.085;

      // Subtle positional offset (eyeball shifts in socket)
      const targetPosX = mouseX * 0.25;
      const targetPosY = mouseY * 0.22;
      eyeballGroup.position.x += (targetPosX - eyeballGroup.position.x) * 0.085;
      eyeballGroup.position.y += (targetPosY - eyeballGroup.position.y) * 0.085;

      // Update Telemetry States (throttle React updates implicitly)
      if (Math.random() < 0.12) {
        setPitch(Math.round(eyeballGroup.rotation.x * (180 / Math.PI)));
        setYaw(Math.round(eyeballGroup.rotation.y * (180 / Math.PI)));
      }

      // Dynamic Pupil Dilation react based on mouse speed & proximity to center
      const centerDist = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
      // Faster mouse movement or closer center distance contracts pupil (simulating light focus)
      const targetDilation = THREE.MathUtils.clamp(1.4 - centerDist * 0.65, 0.72, 1.35);
      pupilMesh.scale.x += (targetDilation - pupilMesh.scale.x) * 0.08;
      pupilMesh.scale.y += (targetDilation - pupilMesh.scale.y) * 0.08;

      if (Math.random() < 0.15) {
        setDilation(Math.round(pupilMesh.scale.x * 100));
      }

      // Procedural Iris Pulse Intensity
      const pulseIntensityValue = 1.25 + Math.sin(elapsedTime * 4.5) * 0.18 + (isMouseActive ? 0.15 : 0);
      irisMat.emissiveIntensity = pulseIntensityValue;
      
      if (Math.random() < 0.15) {
        setPulseIntensity(parseFloat(pulseIntensityValue.toFixed(2)));
      }

      // Rotate Holographic HUD rings
      ring1.rotation.z += 0.007;
      ring2.rotation.z -= 0.004;
      ring3.rotation.z += 0.012;

      // Subtle scale breathing effect on HUD
      const hudScale = 1.0 + Math.sin(elapsedTime * 2) * 0.018;
      hudGroup.scale.set(hudScale, hudScale, hudScale);

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE LISTENER ---
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();

      // Dispose Three assets
      scleraGeo.dispose();
      scleraMat.dispose();
      scleraTex.dispose();
      
      irisGeo.dispose();
      irisMat.dispose();
      irisTex.dispose();
      
      pupilGeo.dispose();
      pupilMat.dispose();

      corneaGeo.dispose();
      corneaMat.dispose();

      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="optical-intelligence"
      className="relative min-h-screen border-t border-white/5 bg-background px-6 py-24 md:px-10 md:py-32 overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(212,162,47,0.035),transparent_75%)] pointer-events-none" />
      
      <div className="mx-auto max-w-[1400px] relative z-10 flex flex-col lg:grid lg:grid-cols-[6fr_5fr] gap-12 lg:gap-20 items-center min-h-[calc(100vh-16rem)]">
        
        {/* LEFT COMPONENT: WebGL Interactive viewport */}
        <div 
          ref={containerRef} 
          className="relative w-full aspect-square md:max-w-[550px] lg:max-w-none lg:h-[600px] border border-white/5 rounded-3xl bg-zinc-950/20 backdrop-blur-md shadow-2xl flex items-center justify-center group overflow-hidden"
        >
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 hud-tick opacity-15 pointer-events-none" />
          
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-grab active:cursor-grabbing block relative z-10"
          />

          {/* Interactive instruction banner */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500 bg-black/45 border border-white/5 rounded-full px-4 py-1.5 backdrop-blur-md pointer-events-none select-none z-20 transition-all duration-300 group-hover:text-accent group-hover:border-accent/40 group-hover:shadow-[0_0_15px_rgba(212,162,47,0.15)]">
            Hover to direct gaze // click-drag active
          </div>

          {/* Inner HUD framing corners inside viewport */}
          <div className="absolute top-4 left-4 text-accent/50"><HudFrame corner="tl" size={14} /></div>
          <div className="absolute top-4 right-4 text-accent/50"><HudFrame corner="tr" size={14} /></div>
          <div className="absolute bottom-4 left-4 text-accent/50"><HudFrame corner="bl" size={14} /></div>
          <div className="absolute bottom-4 right-4 text-accent/50"><HudFrame corner="br" size={14} /></div>
        </div>

        {/* RIGHT COMPONENT: Narrative details and diagnostics HUD */}
        <div className="flex flex-col gap-8 w-full max-w-[620px] lg:max-w-none">
          <div className="flex flex-col gap-4">
            <EyebrowBadge>OPTICAL INTELLIGENCE SYSTEM // MARK LXXXV</EyebrowBadge>
            <h2 className="font-sans text-4xl md:text-6xl font-semibold leading-[0.95] tracking-tighter text-foreground">
              Proximity Gaze &amp; <br />
              <span className="text-accent">Holographic Vision.</span>
            </h2>
            <p className="font-sans text-base md:text-lg leading-relaxed text-zinc-400">
              The Mark LXXXV suit integrates J.A.R.V.I.S. neural-optical links. 
              This interactive diagnostics module monitors target fixation, eye rotation matrices, 
              and pupil response mechanisms. Interact with the 3D projection node on the left to test 
              dynamic optic responses.
            </p>
          </div>

          {/* Holographic Diagnostic Telemetry Board */}
          <div className="border border-white/8 rounded-2xl bg-zinc-950/45 p-6 font-mono text-xs flex flex-col gap-4 relative overflow-hidden backdrop-blur-md shadow-lg">
            <div className="absolute top-0 right-0 h-[2px] bg-accent w-24 shadow-[0_0_8px_rgba(212,162,47,0.8)]" />
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest">DIAGNOSTIC CHANNEL // AOA_EYE</span>
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] ${
                lockStatus === "LOCKED" 
                  ? "bg-accent-soft border-accent/30 text-accent font-semibold" 
                  : "bg-white/5 border-white/10 text-zinc-400"
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${lockStatus === "LOCKED" ? "bg-accent animate-pulse" : "bg-zinc-500"}`} />
                {lockStatus}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-[11px] py-1">
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500">PITCH ANGLE (X)</span>
                <span className="text-foreground text-sm font-semibold">{pitch}°</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500">YAW ANGLE (Y)</span>
                <span className="text-foreground text-sm font-semibold">{yaw}°</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500">PUPIL DILATION</span>
                <span className="text-foreground text-sm font-semibold">{dilation}%</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500">IRIS PULSE LEVEL</span>
                <span className="text-foreground text-sm font-semibold">{(pulseIntensity * 100).toFixed(0)}%</span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-1 flex flex-col gap-2">
              <div className="flex justify-between text-[10px] text-zinc-500">
                <span>CURSOR VECTOR TRACKING</span>
                <span>COORD GRID: 2D_PLANAR</span>
              </div>
              
              {/* Dynamic Coordinate Bar Visualizer */}
              <div className="h-6 w-full bg-black/60 rounded border border-white/5 flex items-center px-3 justify-between relative overflow-hidden">
                <div className="absolute inset-y-0 left-1/2 w-px bg-white/10 pointer-events-none" />
                <span className="text-accent text-[10px]">X: {mousePos.x.toFixed(3)}</span>
                <span className="text-accent text-[10px]">Y: {mousePos.y.toFixed(3)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
