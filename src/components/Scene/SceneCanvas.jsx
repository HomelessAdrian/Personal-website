import { Component, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView, useReducedMotion } from "motion/react";

const hasWebGL = () => {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(context);
};

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const SceneCanvas = ({ className, children, ...canvasProps }) => {
  const ref = useRef(null);
  const [supported] = useState(hasWebGL);
  const isInView = useInView(ref);
  const shouldReduceMotion = useReducedMotion();

  let frameloop = isInView ? "always" : "never";
  if (shouldReduceMotion) frameloop = "demand";

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {supported && (
        <SceneBoundary>
          <Canvas
            flat
            dpr={[1, 1.75]}
            frameloop={frameloop}
            resize={{ scroll: false, offsetSize: true }}
            style={{ pointerEvents: "none" }}
            {...canvasProps}
          >
            {children}
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  );
};

export default SceneCanvas;
