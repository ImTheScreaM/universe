import { Html } from "@react-three/drei";
import { galaxyButton } from "../types/galaxy";


export default function GalaxyButton({ onClick }: galaxyButton) {
  return (
    <Html center position={[ 0, -5, 0, ]}>
      <button
        onClick={onClick} 
        style={{
          border: "1px solid rgba(255, 130, 180, 0.5)",
          borderRadius: "999px",
          padding: "14px 28px",
          color: "#ffffff",
          background: "rgba(255, 30, 105, 0.16)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 0 30px rgba(255, 0, 100, 0.25)",
          cursor: "pointer",
          fontSize: "16px",
          whiteSpace: "nowrap",
        }}
      >
        Нажми на галактику ❤️
      </button>
    </Html>
  );
}
