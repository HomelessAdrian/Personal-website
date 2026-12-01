import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { SRGBColorSpace } from "three";
import SceneCanvas from "@/components/Scene/SceneCanvas";
import { useThemeColors } from "@/hooks/useThemeColors";

const CANVAS_SCALE = 1.75;
const FOV = 35;
const CAMERA_Z = CANVAS_SCALE / Math.tan((FOV * Math.PI) / 360);
const LABEL_HEIGHT = 0.25;

const orbits = [
  {
    radius: 1.22,
    tilt: 0.62,
    roll: -0.3,
    speed: 0.24,
    offset: 0,
    color: "accent",
    labels: ["React", "TypeScript", "Next.js"],
  },
  {
    radius: 1.28,
    tilt: 0.72,
    roll: 0.5,
    speed: -0.18,
    offset: Math.PI / 3,
    color: "accent2",
    labels: ["MobX", "Zustand", "React Query"],
  },
];

const drawLabel = (text, { surface, foreground }, borderColor) => {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const font = "700 40px system-ui, sans-serif";

  context.font = font;
  canvas.width = Math.ceil(context.measureText(text).width) + 56;
  canvas.height = 76;

  context.beginPath();
  context.roundRect(3, 3, canvas.width - 6, canvas.height - 6, 35);
  context.fillStyle = surface;
  context.fill();
  context.lineWidth = 4;
  context.strokeStyle = borderColor;
  context.stroke();

  context.font = font;
  context.fillStyle = foreground;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  return canvas;
};

const Orbit = ({ orbit, colors }) => {
  const sprites = useRef([]);
  const phase = useRef(orbit.offset);
  const color = colors[orbit.color];

  const labels = useMemo(
    () => orbit.labels.map((text) => drawLabel(text, colors, color)),
    [orbit, colors, color]
  );

  useFrame((_, delta) => {
    phase.current += Math.min(delta, 0.05) * orbit.speed;

    sprites.current.forEach((sprite, index) => {
      const angle =
        phase.current + (index * Math.PI * 2) / orbit.labels.length;
      sprite?.position.set(
        Math.cos(angle) * orbit.radius,
        0,
        Math.sin(angle) * orbit.radius
      );
    });
  });

  return (
    <group rotation={[orbit.tilt, 0, orbit.roll]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbit.radius, 0.008, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {labels.map((canvas, index) => (
        <sprite
          key={orbit.labels[index]}
          ref={(sprite) => {
            sprites.current[index] = sprite;
          }}
          scale={[
            (LABEL_HEIGHT * canvas.width) / canvas.height,
            LABEL_HEIGHT,
            1,
          ]}
        >
          <spriteMaterial transparent alphaTest={0.05}>
            <canvasTexture
              attach="map"
              args={[canvas]}
              colorSpace={SRGBColorSpace}
              anisotropy={4}
            />
          </spriteMaterial>
        </sprite>
      ))}
    </group>
  );
};

const Orbits = () => {
  const colors = useThemeColors();

  return (
    <>
      <mesh renderOrder={-1}>
        <circleGeometry args={[1, 96]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>

      {orbits.map((orbit) => (
        <Orbit key={orbit.color} orbit={orbit} colors={colors} />
      ))}
    </>
  );
};

const OrbitScene = ({ className }) => {
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
    >
      <Orbits />
    </SceneCanvas>
  );
};

export default OrbitScene;
