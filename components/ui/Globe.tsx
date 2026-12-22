"use client";
import { useEffect, useMemo, useState } from "react";
import { Color, Scene, Fog, PerspectiveCamera, Vector3 } from "three";
import ThreeGlobe from "three-globe";
import { useThree, ThreeElement, Canvas, extend } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import countries from "@/data/globe.json";

declare module "@react-three/fiber" {
  interface ThreeElements {
    threeGlobe: ThreeElement<typeof ThreeGlobe>;
  }
}

extend({ ThreeGlobe });

const RING_PROPAGATION_SPEED = 3;
const aspect = 1.2;
const cameraZ = 300;

type Position = {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
};

export type GlobeConfig = {
  pointSize?: number;
  globeColor?: string;
  showAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereAltitude?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shininess?: number;
  polygonColor?: string;
  ambientLight?: string;
  directionalLeftLight?: string;
  directionalTopLight?: string;
  pointLight?: string;
  arcTime?: number;
  arcLength?: number;
  rings?: number;
  maxRings?: number;
  initialPosition?: {
    lat: number;
    lng: number;
  };
  autoRotate?: boolean;
  autoRotateSpeed?: number;
};

interface WorldProps {
  globeConfig: GlobeConfig;
  data: Position[];
}

type GlobePoint = {
  size: number;
  order: number;
  color: (t: number) => string;
  colorHex: string;
  lat: number;
  lng: number;
};

export function Globe({ globeConfig, data }: WorldProps) {
  const [globeEl, setGlobeEl] = useState<ThreeGlobe | null>(null);

  const {
    pointSize = 1,
    atmosphereColor = "#ffffff",
    showAtmosphere = true,
    atmosphereAltitude = 0.1,
    polygonColor = "rgba(255,255,255,0.7)",
    globeColor = "#1d072e",
    emissive = "#000000",
    emissiveIntensity = 0.1,
    shininess = 0.9,
    arcTime = 2000,
    arcLength = 0.9,
    rings = 1,
    maxRings = 3,
  } = globeConfig;

  const globeData = useMemo<GlobePoint[]>(() => {
    const points: GlobePoint[] = [];

    for (const arc of data) {
      const rgb = hexToRgb(arc.color) as { r: number; g: number; b: number };
      const color = (t: number) =>
        `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${1 - t})`;

      points.push({
        size: pointSize,
        order: arc.order,
        color,
        colorHex: arc.color,
        lat: arc.startLat,
        lng: arc.startLng,
      });
      points.push({
        size: pointSize,
        order: arc.order,
        color,
        colorHex: arc.color,
        lat: arc.endLat,
        lng: arc.endLng,
      });
    }

    // Remove duplicates for the same lat and lng
    return points.filter(
      (v, i, a) => a.findIndex((v2) => v2.lat === v.lat && v2.lng === v.lng) === i
    );
  }, [data, pointSize]);

  useEffect(() => {
    if (!globeEl) return;

    const globeMaterial = globeEl.globeMaterial() as unknown as {
      color: Color;
      emissive: Color;
      emissiveIntensity: number;
      shininess: number;
    };
    globeMaterial.color = new Color(globeColor);
    globeMaterial.emissive = new Color(emissive);
    globeMaterial.emissiveIntensity = emissiveIntensity;
    globeMaterial.shininess = shininess;
  }, [globeEl, globeColor, emissive, emissiveIntensity, shininess]);

  useEffect(() => {
    if (!globeEl) return;

    globeEl
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .showAtmosphere(showAtmosphere)
      .atmosphereColor(atmosphereColor)
      .atmosphereAltitude(atmosphereAltitude)
      .hexPolygonColor(() => polygonColor);

    globeEl
      .arcsData(data)
      .arcStartLat((d) => (d as { startLat: number }).startLat)
      .arcStartLng((d) => (d as { startLng: number }).startLng)
      .arcEndLat((d) => (d as { endLat: number }).endLat)
      .arcEndLng((d) => (d as { endLng: number }).endLng)
      .arcColor((e: object) => (e as { color: string }).color)
      .arcAltitude((e) => (e as { arcAlt: number }).arcAlt)
      .arcStroke((e) => [0.32, 0.28, 0.3][(e as { order: number }).order % 3])
      .arcDashLength(arcLength)
      .arcDashInitialGap((e) => (e as { order: number }).order)
      .arcDashGap(15)
      .arcDashAnimateTime(arcTime);

    globeEl
      .pointsData(globeData)
      .pointColor((e: object) => (e as { colorHex: string }).colorHex)
      .pointsMerge(true)
      .pointAltitude(0.0)
      .pointRadius(2);

    globeEl
      .ringsData([])
      .ringColor((e: object) => {
        const point = e as { color?: (t: number) => string };
        return (t: number) => point.color?.(t) ?? "#ffffff";
      })
      .ringMaxRadius(maxRings)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod((arcTime * arcLength) / rings);
  }, [
    globeEl,
    data,
    globeData,
    showAtmosphere,
    atmosphereColor,
    atmosphereAltitude,
    polygonColor,
    arcTime,
    arcLength,
    rings,
    maxRings,
  ]);

  useEffect(() => {
    if (!globeEl || globeData.length === 0) return;

    const interval = setInterval(() => {
      const numbersOfRings = genRandomNumbers(
        0,
        data.length,
        Math.floor((data.length * 4) / 5)
      );

      globeEl.ringsData(globeData.filter((_, i) => numbersOfRings.includes(i)));
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [globeEl, globeData, data.length]);

  return (
    <>
      <threeGlobe ref={setGlobeEl} />
    </>
  );
}

export function WebGLRendererConfig() {
  const { gl, size } = useThree();

  useEffect(() => {
    gl.setPixelRatio(window.devicePixelRatio);
    gl.setSize(size.width, size.height);
    gl.setClearColor(0xffaaff, 0);
  }, [gl, size.width, size.height]);

  return null;
}

export function World(props: WorldProps) {
  const { globeConfig } = props;
  const scene = useMemo(() => {
    const s = new Scene();
    s.fog = new Fog(0xffffff, 400, 2000);
    return s;
  }, []);
  const camera = useMemo(
    () => new PerspectiveCamera(50, aspect, 180, 1800),
    []
  );

  return (
    <Canvas scene={scene} camera={camera}>
      <WebGLRendererConfig />
      <ambientLight color={globeConfig.ambientLight} intensity={0.6} />
      <directionalLight
        color={globeConfig.directionalLeftLight}
        position={new Vector3(-400, 100, 400)}
      />
      <directionalLight
        color={globeConfig.directionalTopLight}
        position={new Vector3(-200, 500, 200)}
      />
      <pointLight
        color={globeConfig.pointLight}
        position={new Vector3(-200, 500, 200)}
        intensity={0.8}
      />
      <Globe {...props} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={cameraZ}
        maxDistance={cameraZ}
        autoRotateSpeed={1}
        autoRotate={true}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </Canvas>
  );
}

export function hexToRgb(hex: string) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const normalized = hex.replace(
    shorthandRegex,
    (_m, r: string, g: string, b: string) => r + r + g + g + b + b
  );

  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function genRandomNumbers(min: number, max: number, count: number) {
  const arr: number[] = [];
  while (arr.length < count) {
    const r = Math.floor(Math.random() * (max - min)) + min;
    if (arr.indexOf(r) === -1) arr.push(r);
  }

  return arr;
}
