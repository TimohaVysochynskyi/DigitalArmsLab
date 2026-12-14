import { Box3, Vector3, type Object3D, type SkinnedMesh } from "three";

import { BOUNDS_VERTEX_STRIDE } from "./guide.config";

/** Габарит у поточній позі скелета — за вибіркою вершин зі скінінгом. */
export const skinnedBounds = (root: Object3D) => {
  const box = new Box3();
  const vertex = new Vector3();

  root.traverse((object) => {
    const mesh = object as SkinnedMesh;
    if (!mesh.isMesh) return;

    const { count } = mesh.geometry.attributes.position;
    for (let index = 0; index < count; index += BOUNDS_VERTEX_STRIDE) {
      mesh.getVertexPosition(index, vertex);
      box.expandByPoint(vertex.applyMatrix4(mesh.matrixWorld));
    }
  });

  return box;
};
