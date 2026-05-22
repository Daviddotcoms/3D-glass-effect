import { Canvas } from "@react-three/fiber";
import Model from "./experience/Model";
import { Environment, OrbitControls } from "@react-three/drei";

const Scene = () => {
  return (
    <Canvas camera={{ fov: 75 }}>
      <OrbitControls
        enablePan={false}
        enableDamping={false}
        enableRotate={false}
        minDistance={3}
        maxDistance={5}
      />
      <directionalLight position={[0, 2, 3]} intensity={3} />
      <Environment preset="city" />
      <Model />
    </Canvas>
  );
};

export default Scene;
