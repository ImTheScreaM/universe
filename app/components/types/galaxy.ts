import * as THREE from "three";

export type NameTextProps = {
  name: string;
};

export type GalaxyProps = {
  name?: string;
  onStart?: () => void;
};

export type galaxyButton = {
  onClick: () => void;
};

export type GalaxyInstancesProps = {
  count: number;
  geometry: THREE.BufferGeometry;
};
