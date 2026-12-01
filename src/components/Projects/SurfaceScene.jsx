import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, Color, DoubleSide, PlaneGeometry } from "three";
import SceneCanvas from "@/components/Scene/SceneCanvas";
import { useThemeColors } from "@/hooks/useThemeColors";

const SIZE = 7.5;
const SEGMENTS = 36;
const AMPLITUDE = 1.3;

const createGeometry = () => {
  const geometry = new PlaneGeometry(SIZE, SIZE, SEGMENTS, SEGMENTS);
  const colors = new Float32Array(geometry.attributes.position.count * 3);
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  return geometry;
};

const Surface = () => {
  const colors = useThemeColors();
  const invalidate = useThree((state) => state.invalidate);

  const [geometry] = useState(createGeometry);
  const group = useRef(null);
  const mesh = useRef(null);
  const time = useRef(0);
  const palette = useRef(null);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    palette.current = {
      low: new Color(colors.accent2),
      middle: new Color(colors.muted),
      high: new Color(colors.accent),
      mixed: new Color(),
    };
    invalidate();
  }, [colors, invalidate]);

  useFrame((_, delta) => {
    if (!palette.current) return;

    const step = Math.min(delta, 0.05);
    time.current += step;
    group.current.rotation.y += step * 0.18;

    const { low, middle, high, mixed } = palette.current;
    const { position, color } = mesh.current.geometry.attributes;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const value =
        Math.sin(x * 0.9 + time.current) *
        Math.cos(y * 0.7 - time.current * 0.6);

      position.setZ(i, value * AMPLITUDE);
      mixed
        .copy(middle)
        .lerp(value < 0 ? low : high, Math.abs(value))
        .toArray(color.array, i * 3);
    }

    position.needsUpdate = true;
    color.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={mesh} geometry={geometry} frustumCulled={false}>
          <meshBasicMaterial vertexColors side={DoubleSide} />
        </mesh>
        <mesh geometry={geometry} frustumCulled={false}>
          <meshBasicMaterial
            color={colors.surface}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
      <gridHelper
        args={[SIZE, 8, colors.muted, colors.muted]}
        position={[0, -AMPLITUDE - 0.4, 0]}
      />
    </group>
  );
};

const SurfaceScene = ({ className }) => {
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [8, 6, 10], fov: 34 }}
    >
      <Surface />
    </SceneCanvas>
  );
};

export default SurfaceScene;
