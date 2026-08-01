import * as THREE from "three";

export const HeartGeometry = () => {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.7);
  shape.bezierCurveTo(-0.7, -0.7, -1.1, 0.0, -1.0, 0.4);
  shape.bezierCurveTo(-0.9, 0.8, -0.3, 0.8, 0, 0.3);
  shape.bezierCurveTo(0.3, 0.8, 0.9, 0.8, 1.0, 0.4);
  shape.bezierCurveTo(1.1, 0.0, 0.7, -0.7, 0, -0.7);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.1,

    bevelEnabled: true,

    bevelThickness: 0.03,

    bevelSize: 0.03,

    bevelSegments: 2,
  });

  geometry.center();
  return geometry;
};
