import { Text, MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useControls } from "leva";
import { useRef } from "react";
import type { Mesh } from "three";

const Model = () => {
  const mesh = useRef<Mesh | null>(null);
  const { viewport } = useThree();

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.005;
      mesh.current.rotation.y += 0.004;
      mesh.current.rotation.z += 0.002;
    }
  });

  const materialProps = useControls({
    thickness: { value: 0.2, min: 0, max: 1, step: 0.05 },
    metalness: { value: 0.01, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.1, min: 0, max: 1, step: 0.1 },
    transmission: { value: 1, min: 0, max: 1, step: 0.1 },
    ior: { value: 0.9, min: 0, max: 3, step: 0.1 },
    chromaticAberration: { value: 0.24, min: 0, max: 1 },
    backside: { value: true },
  });

  return (
    <group scale={viewport.width / 10}>
      <Text
        fontSize={1.9}
        position={[0, 0, -1]}
        font="fonts\Round-8\ROUND 8-FOUR\Desktop\ROUND8-FOUR.otf"
      >
        3D Glass Effect
      </Text>
      <mesh ref={mesh}>
        <torusGeometry args={[0.8, 0.4, 32, 80]} />
        <MeshTransmissionMaterial {...materialProps} />
      </mesh>
    </group>
  );
};

export default Model;
