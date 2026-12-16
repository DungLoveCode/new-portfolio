import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  Box3,
  type Group,
  MathUtils,
  Matrix4,
  Quaternion,
  Vector3,
} from "three";

const rest = new Quaternion()
  .setFromRotationMatrix(
    new Matrix4().lookAt(
      new Vector3(0.235, 0.7, 0.73),
      new Vector3(),
      new Vector3(0, 1, 0),
    ),
  )
  .multiply(
    new Quaternion().setFromAxisAngle(
      new Vector3(0, 0, 1),
      MathUtils.degToRad(23),
    ),
  )
  .invert();

function Plane({ visible }: { visible: boolean }) {
  const { scene } = useGLTF("/models/signature.glb", false, false);
  const plane = useMemo(() => {
    const model = scene.clone();
    model.quaternion.copy(rest);
    const bounds = new Box3().setFromObject(model, true);
    model.position.sub(bounds.getCenter(new Vector3()));
    return { model, span: bounds.getSize(new Vector3()).y * 1.17 };
  }, [scene]);
  const pivot = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const { gl, camera, size, invalidate } = useThree();
  useLayoutEffect(() => {
    camera.zoom = size.height / plane.span;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.height, plane.span, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    const hero = canvas.closest<HTMLElement>(".hero");
    if (!hero || !visible) return;
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      target.current.x =
        MathUtils.clamp(
          (event.clientY - rect.top) / rect.height - 0.5,
          -0.5,
          0.5,
        ) * 0.24;
      target.current.y =
        MathUtils.clamp(
          (event.clientX - rect.left) / rect.width - 0.5,
          -0.5,
          0.5,
        ) * 0.32;
      invalidate();
    }
    function reset() {
      target.current.x = target.current.y = 0;
      invalidate();
    }
    reset();
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
    };
  }, [gl, visible, invalidate]);

  useFrame((state, delta) => {
    if (!visible || !pivot.current) return;
    if (!gl.domElement.dataset.ready && !gl.getContext().isContextLost())
      gl.domElement.dataset.ready = "true";
    const rotation = pivot.current.rotation;
    const dt = Math.min(delta, 0.04);
    let moving = false;
    for (const axis of ["x", "y"] as const) {
      const goal = target.current[axis];
      if (Math.abs(rotation[axis] - goal) < 0.0005) rotation[axis] = goal;
      else {
        rotation[axis] = MathUtils.damp(rotation[axis], goal, 7, dt);
        moving = true;
      }
    }
    if (moving) state.invalidate();
  });
  return (
    <group ref={pivot}>
      <primitive object={plane.model} dispose={null} />
    </group>
  );
}

export default function PlaneScene({ visible }: { visible: boolean }) {
  return (
    <div className="plane-scene">
      <Canvas
        orthographic
        flat
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 12], near: 0.1, far: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", () => {
            delete canvas.dataset.ready;
          });
        }}
      >
        <ambientLight color={0xfffbf3} intensity={1.16} />
        <pointLight position={[-5, 5, 2]} color={0xfff4df} intensity={127} />
        <pointLight position={[1, 3, -4]} color={0xfff9ee} intensity={48} />
        <pointLight position={[4, 1, 2]} color={0xbfd5ff} intensity={27} />
        <pointLight position={[-2, -5, 3]} color={0xe4eaff} intensity={52} />
        <Plane visible={visible} />
      </Canvas>
    </div>
  );
}
