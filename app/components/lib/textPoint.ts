import * as THREE from "three";

export function createTextPoints(
  text: string,
  maxPoints: number,
): Float32Array {
  if (typeof window === "undefined") {
    return new Float32Array(maxPoints * 3);
  }

  const canvas = document.createElement("canvas");

  canvas.width = 1600;
  canvas.height = 450;

  const context = canvas.getContext("2d");

  if (!context) {
    return new Float32Array(maxPoints * 3);
  }

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#ffffff";
  context.font = "bold 250px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const image = context.getImageData(0, 0, canvas.width, canvas.height);

  const allPoints: THREE.Vector3[] = [];

  const step = 4;

  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const index = (y * canvas.width + x) * 4;

      const alpha = image.data[index + 3];

      if (alpha > 128) {
        allPoints.push(
          new THREE.Vector3(
            (x - canvas.width / 2) * 0.015,

            -(y - canvas.height / 2) * 0.015,

            (Math.random() - 0.5) * 0.15,
          ),
        );
      }
    }
  }

  let selectedPoints = allPoints;

  if (allPoints.length > maxPoints) {
    selectedPoints = [];

    const ratio = allPoints.length / maxPoints;

    for (let i = 0; i < maxPoints; i++) {
      const index = Math.floor(i * ratio);

      selectedPoints.push(allPoints[index]);
    }
  }

  for (let i = selectedPoints.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [selectedPoints[i], selectedPoints[j]] = [
      selectedPoints[j],
      selectedPoints[i],
    ];
  }

  const positions = new Float32Array(maxPoints * 3);

  for (let i = 0; i < maxPoints; i++) {
    const point = selectedPoints[i % selectedPoints.length];

    positions[i * 3] = point.x;

    positions[i * 3 + 1] = point.y;

    positions[i * 3 + 2] = point.z;
  }

  return positions;
}
