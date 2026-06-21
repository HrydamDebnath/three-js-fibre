//*****Normal Rotation Animation*****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";

// const Box = () => {
//   const cylinderRef = useRef();
//   const coneRef = useRef();

//   useFrame(() => {
//     if (cylinderRef.current) {
//       cylinderRef.current.rotation.z += 0.01;
//     }

//     if (coneRef.current) {
//       coneRef.current.rotation.x += 0.02;
//     }
//   });

//   return (
//     <>
//       <mesh ref={cylinderRef}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" wireframe={true} />
//       </mesh>

//       <mesh position={[3, 0, 0]} ref={coneRef}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" wireframe={true} />
//       </mesh>
//     </>
//   );
// };

// const App = () => {
//   return (
//     <Canvas camera={{ position: [3, 2, 6] }}>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />

//       <Box />
//     </Canvas>
//   );
// };

// export default App;





//*****Normal Rotation Animation 2*****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";

// const Box = () => {
//   const cylinderRef = useRef();
//   const coneRef = useRef();

//   useFrame((state, delta) => {
//     if (cylinderRef.current) {
//       cylinderRef.current.rotation.x += delta * 20;
//     }

//     if (coneRef.current) {
//       coneRef.current.rotation.x += delta * 50;
//     }
//   });

//   return (
//     <>
//       <mesh ref={cylinderRef} position={[-2, 0, 0]}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" wireframe />
//       </mesh>

//       <mesh ref={coneRef} position={[2, 0, 0]}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" wireframe />
//       </mesh>
//     </>
//   );
// };

// export default function App() {
//   return (
//     <Canvas camera={{ position: [0, 0, 4] }}>
//       <ambientLight intensity={2} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }








//*****larp animation basially for smoothness*****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";

// const Box = () => {
//   const cylinderRef = useRef();
//   const coneRef = useRef();

//   useFrame((state, delta) => {
//   // 1. Calculate where the mouse wants the objects to go
//   const targetX = state.mouse.x * 2;

//   // 2. Apply the smooth easing calculation to the cylinder
//   if (cylinderRef.current) {
//     cylinderRef.current.position.x += (targetX - cylinderRef.current.position.x) * 0.9;
//   }

//   // 3. Apply the smooth easing calculation to the cone
//   if (coneRef.current) {
//     coneRef.current.position.x += (targetX - coneRef.current.position.x) * 0.9;
//   }
// });

//   return (
//     <>
//       <mesh ref={cylinderRef} position={[-2, 0, 0]}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow"  />
//       </mesh>

//       <mesh ref={coneRef} position={[2, 0, 0]}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange"  />
//       </mesh>
//     </>
//   );
// };

// export default function App() {
//   return (
//     <Canvas >
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }











//****another lap animation****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";

// const Box = () => {
//   const cylinderRef = useRef();
//   const coneRef = useRef();

//  useFrame((state, delta) => {
//   // 1. Get the elapsed time from the clock
//   const t = state.clock.getElapsedTime();

//   // 2. Calculate the oscillating target position
//   const targetX = Math.sin(t) * 2;

//   // 3. Smoothly move the cylinder toward the targetX
//   if (cylinderRef.current) {
//     cylinderRef.current.position.x += (targetX - cylinderRef.current.position.x) * 0.1;
//   }

//   // 4. Smoothly move the cone toward the targetX
//   if (coneRef.current) {
//     coneRef.current.position.x += (targetX - coneRef.current.position.x) * 0.1;
//   }
// });

//   return (
//     <>
//       <mesh ref={cylinderRef} position={[-2, 0, 0]}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow"  />
//       </mesh>

//       <mesh ref={coneRef} position={[2, 0, 0]}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange"  />
//       </mesh>
//     </>
//   );
// };

// export default function App() {
//   return (
//     <Canvas >
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }














//****multiple object animation****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";

// // 1. Destructured 'position' correctly from props
// const Box = ({ position }) => {
//   const cylinderRef = useRef();
//   const coneRef = useRef();

//   useFrame((state, delta) => {
//     const t = state.clock.getElapsedTime();
//     const targetX = Math.sin(t) * 2;

//     if (cylinderRef.current) {
//       cylinderRef.current.position.x += (targetX - cylinderRef.current.position.x) * 0.1;
//     }

//     if (coneRef.current) {
//       coneRef.current.position.x += (targetX - coneRef.current.position.x) * 0.1;
//     }
//   });

//   return (
//     // 2. Wrapped the pairs in a <group> using the passed-in position
//     <group position={position}>
//       {/* Starting local position [ -2, 0, 0 ] relative to the group */}
//       <mesh ref={cylinderRef} position={[-2, 0, 0]}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" />
//       </mesh>

//       {/* Starting local position [ 2, 0, 0 ] relative to the group */}
//       <mesh ref={coneRef} position={[2, 0, 0]}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" />
//       </mesh>
//     </group>
//   );
// };

// export default function App() {
//   return (
//     <Canvas camera={{ position: [0, 0, 6] }}> 
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       {/* 3. Your distinct Box instances now position themselves correctly in 3D space */}
//       <Box position={[-2, 0, 0]} />
//       <Box position={[0, 0, 0]} />
//       <Box position={[2, 0, 0]} />
//     </Canvas>
//   );
// }










//****orbitcontrols****//

// import { Canvas} from "@react-three/fiber";
// import { OrbitControls } from '@react-three/drei';
// const Box = (position) => {
  
 
//   return (
//     <>
//       <mesh position={[-2, 0, 0]} >
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" wireframe={true} />
//       </mesh>

//       <mesh  position={[2, 0, 0]} >
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" wireframe={true}  />
//       </mesh>
//     </>
//   );
// };

// export default function App() {
//   return (
//     <Canvas >
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box  />
//       <OrbitControls 
//       enableDamping={true}
//       dampingFactor={.02}
//       enableRotate={true}
//       enableZoom={false}
//       autoRotate={false}
//       autoRotateSpeed={100}
//       minDistance={2}
//       maxDistance={10}
//       target={1,2,0}/>
//     </Canvas>
//   );
// }











//****click functions****//

// import { useRef } from "react";
// import { Canvas } from "@react-three/fiber";

// const Box = () => {
//   // Create distinct refs for each mesh
//   const cylinderRef = useRef();
//   const coneRef = useRef(); 

//   // Separate click handlers so each shape handles its own rotation
//   const handleCylinderClick = () => {
//     cylinderRef.current.rotation.x += Math.PI / 2;
//   };

//   const handleConeClick = () => {
//     coneRef.current.rotation.x += Math.PI / 2;
//   }; 

//   return (
//     <>
//       {/* Cylinder Mesh */}
//       <mesh ref={cylinderRef} onClick={handleCylinderClick} position={[-2, 0, 0]}>
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" wireframe={true} />
//       </mesh>

//       {/* Cone Mesh */}
//       <mesh ref={coneRef} onClick={handleConeClick} position={[2, 0, 0]}>
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" wireframe={true} />
//       </mesh>
//     </>
//   );
// };

// export default function App() {
//   return (
//     <Canvas>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }













//****hover for two objects****//

// import React, { useRef, useState } from "react";
// import { Canvas } from "@react-three/fiber";

// function Box() {
//   // 1. Separate refs for direct manipulation (like rotation if needed later)
//   const cylinderRef = useRef();
//   const coneRef = useRef(); 

//   // 2. Separate hover states so they scale independently
//   const [cylinderHovered, setCylinderHovered] = useState(false);
//   const [coneHovered, setConeHovered] = useState(false);

//   return (
//     <>
//       {/* Cylinder Mesh */}
//       <mesh 
//         ref={cylinderRef} 
//         scale={cylinderHovered ? 1.5 : 1}
//         onPointerOver={() => setCylinderHovered(true)}
//         onPointerOut={() => setCylinderHovered(false)}
//         position={[-2, 0, 0]}
//       >
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial color="yellow" wireframe={true} />
//       </mesh>

//       {/* Cone Mesh */}
//       <mesh 
//         ref={coneRef} 
//         scale={coneHovered ? 1.5 : 1}
//         onPointerOver={() => setConeHovered(true)}
//         onPointerOut={() => setConeHovered(false)}
//         position={[2, 0, 0]}
//       >
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial color="orange" wireframe={true} />
//       </mesh>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <Canvas>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }













//****cursor chnage on hover****//

// import React, { useRef, useState } from "react";
// import { Canvas } from "@react-three/fiber";

// function Box() {
//   const cylinderRef = useRef();
//   const coneRef = useRef(); 

//   const [cylinderHovered, setCylinderHovered] = useState(false);
//   const [coneHovered, setConeHovered] = useState(false);

//   return (
//     <>
//       {/* Cylinder Mesh */}
//       <mesh 
//         ref={cylinderRef} 
//         scale={cylinderHovered ? 1.5 : 1}
//         onPointerOver={() => {
//           setCylinderHovered(true);
//           document.body.style.cursor = "pointer"; // Changes cursor to hand pointer
//         }}
//         onPointerOut={() => {
//           setCylinderHovered(false);
//           document.body.style.cursor = "auto";    // Resets cursor
//         }}
//         position={[-2, 0, 0]}
//       >
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         {/* Colors change when hovered */}
//         <meshStandardMaterial 
//           color={cylinderHovered ? "hotpink" : "yellow"} 
//           wireframe={true} 
//         />
//       </mesh>

//       {/* Cone Mesh */}
//       <mesh 
//         ref={coneRef} 
//         scale={coneHovered ? 1.5 : 1}
//         onPointerOver={() => {
//           setConeHovered(true);
//           document.body.style.cursor = "pointer"; // Changes cursor to hand pointer
//         }}
//         onPointerOut={() => {
//           setConeHovered(false);
//           document.body.style.cursor = "auto";    // Resets cursor
//         }}
//         position={[2, 0, 0]}
//       >
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         {/* Colors change when hovered */}
//         <meshStandardMaterial 
//           color={coneHovered ? "red" : "orange"} 
//           wireframe={true} 
//         />
//       </mesh>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <Canvas>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box />
//     </Canvas>
//   );
// }
















//****raycasting(basic)****//

// import React, { useRef } from "react";
// import { Canvas } from "@react-three/fiber";

// function Box({ color, position }) {
//   const cylinderRef = useRef();
//   const coneRef = useRef(); 

//   return (
//     <>
//       <mesh 
//         ref={cylinderRef} 
//         position={position} 
//         onClick={() => console.log(color)}
//       >
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//         <meshStandardMaterial 
//           color={color} 
//           wireframe={true} 
//         />
//       </mesh>

//       {/* Added position prop here to prevent overlap */}
//       <mesh 
//         ref={coneRef} 
//         position={[position[0] + 2, position[1], position[2]]}
//       >
//         <coneGeometry args={[0.8, 1.5, 32]} />
//         <meshStandardMaterial 
//           color={color} 
//           wireframe={true} 
//         />
//       </mesh>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <Canvas>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Box color="red" position={[-2, 0, 0]} />
//       <Box color="green" position={[2, 0, 0]} />
//     </Canvas>
//   );
// }















//****useGLTF()****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, useGLTF } from '@react-three/drei';

// const Model = () => {
//   const { scene } = useGLTF('/wooden_box.glb');
//   return <primitive object={scene} />;
// };

// export default function App() {
//   return (
//     // style={{ height: "100vh" }} makes it take up the full screen height
//     <Canvas style={{ height: "100vh", background: "#111" }} camera={{ position: [1, 1, 6] }}>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Model />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }












//****model scalling and positioning****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, useGLTF } from '@react-three/drei';

// const Model = () => {
//   const { scene } = useGLTF('/wooden_box.glb');
//   return <primitive object={scene} scale={1} position={[3,0,0]}/>;
// };

// export default function App() {
//   return (
//     // style={{ height: "100vh" }} makes it take up the full screen height
//     <Canvas style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={1} />
//       <directionalLight position={[2, 3, 2]} />
//       <Model />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }















//****use texture****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,useTexture} from '@react-three/drei';

// const Box=()=>{
// const textreMap = useTexture('/text/normal.jpg')

//   return(
//   <mesh>
//     <boxGeometry />
//     <meshStandardMaterial map={textreMap} color="red" roughness={.5} metalness={1} />
//   </mesh>
//   )
// }

// export default function App() {
//   return (
//     // style={{ height: "100vh" }} makes it take up the full screen height
//     <Canvas style={{ height: "100vh", background: "#111" }} camera={{ position: [1, 1, 6] }}>
//       <ambientLight intensity={0.3} />
//       <directionalLight position={[2, 0, 3]} intensity={2} />
//      <Box />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }















//****multiple texture****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,useTexture} from '@react-three/drei';

// const Box=()=>{
// const texture = useTexture({
//   map:'/text/normal.jpg',
//   normalMap:'/text/color.jpg',
//   roughnessMap:'/text/roughness.jpg'
// })

//   return(
//   <mesh>
//     <boxGeometry />
//     <meshStandardMaterial  color="red" {...texture} />
//   </mesh>
//   )
// }

// export default function App() {
//   return (
//     // style={{ height: "100vh" }} makes it take up the full screen height
//     <Canvas style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={0.3} />
//       <directionalLight position={[2, 0, 0]} intensity={2} />
//      <Box />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }













//****all the lights****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,useTexture} from '@react-three/drei';

// const Box=()=>{
// const texture = useTexture({
//   map:'/text/normal.jpg',
//   normalMap:'/text/color.jpg',
//   roughnessMap:'/text/roughness.jpg'
// })

//   return(
//   <mesh>
//     <boxGeometry />
//     <meshStandardMaterial  color="red" {...texture} />
//   </mesh>
//   )
// }

// export default function App() {
//   return (
//     // style={{ height: "100vh" }} makes it take up the full screen height
//     <Canvas style={{ height: "100vh", background: "#111" }}>
//       {/* <ambientLight intensity={0.3} />
//       <directionalLight position={[2, 0, 0]} intensity={2} /> */}
//       {/* <pointLight position={[0,-2,0]} intensity={1}/> */}
//       <spotLight position={[0,-3,0]} angle={0,3}
//       intensity={2}/>
//      <Box />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }












//****shadows****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, useTexture } from '@react-three/drei';

// const Box = () => {
//   const texture = useTexture({
//     map: '/text/color.jpg',
//     normalMap: '/text/normal.jpg',
//     roughnessMap: '/text/roughness.jpg'
//   });

//   return (
//     <mesh castShadow position={[0, 0.5, 0]}>
//       <boxGeometry />
//       <meshStandardMaterial color="white" {...texture} />
//     </mesh>
//   );
// };

// const Plane = () => { 
//   return (
//     <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
//       <planeGeometry args={[10, 10]} />
//       <meshStandardMaterial color="grey" />
//     </mesh>
//   );
// };

// export default function App() {
//   return (
//     <Canvas shadows camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={0.5} />
//       <directionalLight castShadow position={[2, 5, 5]} intensity={2} />
//       <Box />
//       <Plane />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }















//****hdri****//

import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls,Environment} from '@react-three/drei';



export default function App() {
  return (
    <Canvas  camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
      <ambientLight intensity={0.1}/>
      {/* <directionalLight castShadow position={[2, 5, 5]} intensity={2} /> */}
       <mesh >
      <sphereGeometry />
      <meshStandardMaterial color="white" metalness={1} roughness={0} />
    </mesh>
   <Environment preset="forest" background />
      <OrbitControls /> 
    </Canvas>
  );
}














//****custom hdri****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,Environment} from '@react-three/drei';



// export default function App() {
//   return (
//     <Canvas  camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={0.1}/>
//       {/* <directionalLight castShadow position={[2, 5, 5]} intensity={2} /> */}
//        <mesh >
//       <sphereGeometry />
//       <meshStandardMaterial color="white" metalness={1} roughness={0} />
//     </mesh>
//    <Environment files="/text/german_town_street_1k.hdr" background />
//       <OrbitControls /> 
//     </Canvas>
//   );
// }














//****light helpers****//

// import React, { useRef } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,useHelper} from '@react-three/drei';
// import * as THREE from 'three';
// const Scene=()=>{
//   const lightRef =useRef()
//   useHelper(lightRef,THREE.DirectionalLightHelper,1)
//   return(
//     <>
//     <directionalLight ref={lightRef} position={[2,2,2]}/>
//      <mesh >
//       <boxGeometry />
//       <meshStandardMaterial color="red" metalness={1} roughness={0.5} />
//     </mesh>
//   </>
//   )
// }

// export default function App() {
//   return (
//     <Canvas  camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={1}/>
//       {/* <directionalLight castShadow position={[2, 5, 5]} intensity={2} /> */}
//       <Scene/>
//       <OrbitControls /> 
//     </Canvas>
//   );
// }



















//****group objects****//

// import { Canvas } from "@react-three/fiber";
// import { OrbitControls} from '@react-three/drei';

// const Scene=()=>{
  
//   return(
//    <group>
//     <mesh position={[-1,0,0]}>
//       <boxGeometry/>
//       <meshStandardMaterial color="red"/>
//     </mesh>


//      <mesh position={[1,0,0]}>
//       <sphereGeometry/>
//       <meshStandardMaterial color="yellow"/>
//     </mesh>

//     <mesh position={[4,0,0]}>
//       <cylinderGeometry/>
//       <meshStandardMaterial color="orange"/>
//     </mesh>
//    </group>
//   )
// }

// export default function App() {
//   return (
//     <Canvas  camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={1}/>
//       {/* <directionalLight castShadow position={[2, 5, 5]} intensity={2} /> */}
//       <Scene/>
//       <OrbitControls /> 
//     </Canvas>
//   );
// }




















//****nested objects****//

// import React, {useRef,useState}  from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls} from '@react-three/drei';

// const Scene=()=>{
    
// const parentRef = useRef()
// useFrame((state,delta)=>{
// parentRef.current.rotation.x +=delta
// })
//   return(
//    <group>
//     <mesh ref={parentRef} position={[-1,0,0]}>
//       <boxGeometry/>
//       <meshStandardMaterial color="red"/>
//      <mesh position={[1,0,0]}>
//     <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />
//       <meshStandardMaterial color="yellow"/>
//     </mesh>
//     </mesh>
//    </group>
//   )
// }

// export default function App() {
//   return (
//     <Canvas  camera={{position:[0,2,5]}} style={{ height: "100vh", background: "#111" }}>
//       <ambientLight intensity={1}/>
//       {/* <directionalLight castShadow position={[2, 5, 5]} intensity={2} /> */}
//       <Scene/>
//       <OrbitControls /> 
//     </Canvas>
//   );
// }





















//****reuseable components****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";

// // Reusable component
// function Box({ position, color }) {
//   return (
//     <mesh position={position}>
//       <boxGeometry />
//       <meshStandardMaterial color={color} />
//     </mesh>
//   );
// }

// export default function App() {
//   return (
//     <Canvas camera={{ position: [0, 0, 6] }}>
//       <ambientLight intensity={0.5} />
      
//       {/* Reuse multiple times */}
//       <Box position={[-2, 0, 0]} color="red" />
//       <Box position={[0, 0, 0]} color="blue" />
//       <Box position={[2, 0, 0]} color="green" />

//       {/* Don't forget to include OrbitControls if you want to rotate around them! */}
//       <OrbitControls />
//     </Canvas>
//   );
// }

















//****props driven component****//


// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";

// function Box({ position, color, speed, scale }) {
//   const ref = useRef();

//   // This hook handles the animation frame loop
//   useFrame((state, delta) => {
//     ref.current.rotation.y += delta * speed;
//   });

//   return (
//     <mesh ref={ref} position={position} scale={scale}>
//       <boxGeometry />
//       <meshStandardMaterial color={color} />
//     </mesh>
//   );
// }

// export default function App() {
//   return (
//     <Canvas camera={{ position: [0, 0, 2] }}>
//       <ambientLight intensity={0.5} />
//       <directionalLight position={[3, 3, 3]} intensity={1} />
      
//       {/* Passing different speeds and scales to test uniqueness */}
//       <Box position={[-2, 0, 0]} color="red" speed={1} scale={[1, 1, 1]} />
//       <Box position={[0, 0, 0]} color="blue" speed={2} scale={[1.2, 1.2, 1.2]} />
//       <Box position={[2, 0, 0]} color="green" speed={0.5} scale={[0.8, 0.8, 0.8]} />

//       <OrbitControls />
//     </Canvas>
//   );
// }















//****Time-based camera movement system****//

// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import * as THREE from "three";

// function Scene() {
//   const target = useRef([0, 2, 5]);
//   const lookAtTarget = new THREE.Vector3(0, 0, 0);

//   useFrame((state) => {
//     const t = state.clock.getElapsedTime();

//     if (t < 3) {
//       target.current = [0, 2, 5];
//     } else if (t < 6) {
//       target.current = [5, 2, 5];
//     } else {
//       target.current = [0, 5, 5];
//     }

//     state.camera.position.x +=
//       (target.current[0] - state.camera.position.x) * 0.05;

//     state.camera.position.y +=
//       (target.current[1] - state.camera.position.y) * 0.05;

//     state.camera.position.z +=
//       (target.current[2] - state.camera.position.z) * 0.05;

//     state.camera.lookAt(lookAtTarget);
//   });

//   return (
//     <>
//       <ambientLight intensity={0.5} />
//       <directionalLight position={[3, 3, 3]} intensity={1} />

//       <mesh>
//         <boxGeometry />
//         <meshStandardMaterial color="green" />
//       </mesh>
//     </>
//   );
// }

// export default function App() {
//   return (
//      <div style={{ width: "100vw", height: "100vh" }}>
//     <Canvas camera={{ position: [0, 2, 3] }}>
//       <Scene />
//     </Canvas>
//     </div>
//   );
// }
















//****useMemo()****//


// import React, { useRef, useMemo } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import * as THREE from "three";

// const Box = ({ position, color }) => {
//   const meshRef = useRef();

//   // Create geometry only once
//   const geometry = useMemo(() => {
//     console.log("Geometry created...");
//     return new THREE.BoxGeometry(1, 1, 1);
//   }, []);

//   useFrame((state, delta) => {
//     meshRef.current.rotation.y += delta;
//   });

//   return (
//     <mesh
//       ref={meshRef}
//       position={position}
//       geometry={geometry}
//     >
//       <meshStandardMaterial color={color} />
//     </mesh>
//   );
// };

// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 2, 5] }}>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[2, 2, 2]} />

//         <Box position={[-2, 0, 0]} color="red" />
//         <Box position={[0, 0, 0]} color="green" />
//         <Box position={[2, 0, 0]} color="orange" />

//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }















//****Component Render Optimization(memo())****//

// import React, {useState, useRef, memo,  } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import * as THREE from "three";

// const Box = memo(function Box({color}){
//   console.log("box rendered")
//   return(
//     <mesh>
//       <boxGeometry/>
//       <meshStandardMaterial color={color}/>
//     </mesh>
//   )
// })


  

// export default function App() {
//   const [count,setCount]=useState(1)
//   return (
//     <>
//       <button onClick={()=> setCount(count +1)}>click {count} </button>

//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 2, 5] }}>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[2, 2, 2]} />

//         <Box  color="red" />
  
//         <OrbitControls />
//       </Canvas>
//     </div>
//     </>
//   );
// }


















//****This code uses Instanced Meshes to render 100 cubes efficiently by reusing the same geometry and material instead of creating 100 separate mesh object****//

// import React, { useRef, useEffect } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import * as THREE from "three";

// const InstancingBoxes = () => {
//   const meshRef = useRef();
//   const count = 100;

//   useEffect(() => {
//     const temp = new THREE.Object3D();

//     for (let index = 0; index < count; index++) {
//       temp.position.set(
//         (Math.random() - 0.5) * 10,
//         (Math.random() - 0.5) * 10,
//         (Math.random() - 0.5) * 10
//       );

//       temp.updateMatrix();

//       meshRef.current.setMatrixAt(index, temp.matrix);
//     }

//     meshRef.current.instanceMatrix.needsUpdate = true;
//   }, []);

//   return (
//     <instancedMesh ref={meshRef} args={[null, null, count]}>
//       <sphereGeometry args={[0.3, 0.3, 0.3,3]} />
//       <meshStandardMaterial color="red" />
//     </instancedMesh>
//   );
// };

// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 0, 10] }}>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[2, 2, 2]} />

//         <InstancingBoxes />

//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }





















//****lazy loading(Suspense provides lazy loading support by showing a fallback UI while asynchronous resources like GLTF models or textures are being loaded. 🚀)****//

// import React, { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, useGLTF } from "@react-three/drei";

// const Model = () => {
//   const { scene } = useGLTF("/wooden_box.glb");
//   return <primitive object={scene}/>
// }
// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 0, 10] }}>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[2, 2, 2]} />
//         <Suspense fallback={null}>
//         <Model />
//         </Suspense>
//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }















//*****sky/ background/fog****//

// import React, { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, Sky} from "@react-three/drei";


// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 0, 10] }}>

//         <color attach={"background"} args={["#87CEEB"]}/>

//         <Sky sunPosition={[50,20,50]}/>

//         <fog attach="fog" args={["#C5eeff",5,15]}/>
       
//         <directionalLight position={[2, 2, 2]} />

//         <mesh position={[-2,1,0]} >
//           <boxGeometry />
//           <meshStandardMaterial color="orange"/>
//         </mesh>

//  <mesh position={[2,1,0]} >
//           <sphereGeometry args={[1,32,32]}/>
//           <meshStandardMaterial color="red"/>
//         </mesh>

//         <mesh rotation={[-Math.PI/2,0,0]} >
//           <planeGeometry args={[20,20]}/>
//           <meshStandardMaterial color="yellow"/>
//         </mesh>

//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }

























//****bloom (Makes bright objects glow.)****//

// import React from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import {
//   EffectComposer,
//   Bloom,
//   // Noise,                // Adds film grain/noise 📺
//   // Vignette,             // Darkens screen corners 🎥
//   // DepthOfField,         // Camera blur effect 📸
//   // Pixelation,           // Retro pixel-art look 🕹️
//   // Sepia,                // Vintage photo effect 🟤
//   // BrightnessContrast,   // Adjust brightness & contrast ☀️
//   // HueSaturation,        // Adjust colors & saturation 🌈
//   // GodRays               // Sunlight beam effect ☀️✨
// } from "@react-three/postprocessing";

// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [0, 0, 10] }}>
//         <ambientLight intensity={1} />
//         <directionalLight position={[5, 5, 5]} intensity={2} />

//         <mesh position={[0, 0, 0]}>
//           <sphereGeometry args={[1, 32, 32]} />
//           <meshStandardMaterial
//             color="white"
//             emissive="white"
//             emissiveIntensity={5}
//           />
//         </mesh>

//         <EffectComposer>
//           <Bloom intensity={1.5} />

//           {/* <Noise opacity={0.1} /> */}

//           {/* <Vignette
//             eskil={false}
//             offset={0.1}
//             darkness={1.2}
//           /> */}

//           {/* <DepthOfField
//             focusDistance={0}
//             focalLength={0.02}
//             bokehScale={2}
//           /> */}

//           {/* <Pixelation granularity={8} /> */}

//           {/* <Sepia intensity={1} /> */}

//           {/* <BrightnessContrast
//             brightness={0.1}
//             contrast={0.3}
//           /> */}

//           {/* <HueSaturation
//             hue={0.5}
//             saturation={0.5}
//           /> */}

//           {/* <GodRays /> */}
//         </EffectComposer>

//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }



















//****gsap(for automatic animation)****//

// import React, { useRef, useEffect } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { gsap } from "gsap";

// function Box() {
//   const ref = useRef();

//   useEffect(() => {
//     // GSAP animation
//     gsap.to(ref.current.position, {
//       x: 2,
//       duration: 2,
//       repeat: -1,
//       yoyo: true,
//       ease: "power1.inOut",
//     });
//   }, []);

//   return (
//     <mesh ref={ref}>
//       <boxGeometry />
//       <meshStandardMaterial color="orange" />
//     </mesh>
//   );
// }

// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[10, 10, 5]} intensity={1} />
//         <Box />
//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }






















//****scroll animation****//

// import React, { useRef, useEffect } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// function Box() {
//   const ref = useRef();

//   useEffect(() => {
//     gsap.to(ref.current.position, {
//       x: 3,
//       scrollTrigger: {
//         trigger: ".section",
//         start: "top top",
//         end: "bottom top",
//         scrub: true, // 🔥 smooth scroll control
//       },
//     });
//   }, []);

//   return (
//     <mesh ref={ref}>
//       <boxGeometry />
//       <meshStandardMaterial color="orange" />
//     </mesh>
//   );
// }

// export default function App() {
//   return (
//     <div>
//       {/* Scrollable layout wrapper */}
//       <div className="section" style={{ height: "100vh", background: "#111" }}>
//         <h1 style={{ color: "white", padding: "20px" }}>Scroll Down</h1>
//       </div>
      
//       {/* The full-screen 3D Viewport tracking the scroll */}
//       <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", pointerEvents: "none" }}>
//         <Canvas>
//           <ambientLight intensity={0.5} />
//           <directionalLight position={[10, 10, 5]} intensity={1} />
//           <Box />
//           <OrbitControls enableZoom={false} />
//         </Canvas>
//       </div>
      
//       <div style={{ height: "100vh", background: "#222" }}></div>
//     </div>
//   );
// }




















//***timeline animation***//


// import React, { useRef, useEffect } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { gsap } from "gsap";

// function Box() {
//   const ref = useRef();

//   useEffect(() => {
//     // Initialize a GSAP timeline for sequential animations
//     const tl = gsap.timeline();

//     // Step 1: Move along the x-axis
//     tl.to(ref.current.position, {
//       x: 2,
//       duration: 1,
//     });

//     // Step 2: Rotate (Peeking from the bottom comments hint)
//     tl.to(ref.current.rotation, {
//       y: Math.PI * 6,
//       duration: 1,
//     });
//   }, []);

//   return (
//     <mesh ref={ref}>
//       <boxGeometry />
//       <meshStandardMaterial color="orange" />
//     </mesh>
//   );
// }

// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh", background: "#111" }}>
//       <Canvas>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[10, 10, 5]} intensity={1} />
//         <Box />
//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }




















// {/******* */ <axesHelper args={[5]} /> → Shows three colored lines (red, green, and blue) that help us understand which way is left-right, up-down, and front-back in our 3D world.


// <gridHelper args={[10, 10]} /> → Shows a floor-like grid that helps us see where objects are placed and how big they are in the scene. *****/}


// import React, { useRef, useEffect } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";



// export default function App() {
//   return (
//     <div style={{ width: "100vw", height: "100vh", background: "#111" }}>
//       <Canvas>

//         <axesHelper args={[5]}/>
//         <gridHelper args={[5]}/>
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[10, 10, 5]} intensity={1} />
// <mesh >
//       <boxGeometry />
//       <meshStandardMaterial color="orange" />
//     </mesh>

      
//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }


