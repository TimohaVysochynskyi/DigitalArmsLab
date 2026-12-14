import { MathUtils, type Box3, type PerspectiveCamera } from "three";

import {
  CAMERA_ELEVATION,
  CAMERA_FOV,
  FRAME_BOTTOM_CROP,
  FRAME_SIDE_MARGIN,
  FRAME_TOP_MARGIN,
} from "./guide.config";

/** Ставить камеру спереду так, щоб фігура вписалась у кадр (contain), як картинка. */
export const frameCamera = (
  camera: PerspectiveCamera,
  bounds: Box3,
  aspect: number,
) => {
  const height = bounds.max.y - bounds.min.y;
  const top = bounds.max.y + height * FRAME_TOP_MARGIN;
  const bottom = bounds.min.y + height * FRAME_BOTTOM_CROP;
  const frameHeight = top - bottom;
  const frameWidth = (bounds.max.x - bounds.min.x) * (1 + FRAME_SIDE_MARGIN * 2);

  const tanHalf = Math.tan(MathUtils.degToRad(CAMERA_FOV / 2));
  const distance =
    Math.max(frameHeight / 2 / tanHalf, frameWidth / 2 / (tanHalf * aspect)) +
    (bounds.max.z - bounds.min.z) / 2;

  const centerX = (bounds.min.x + bounds.max.x) / 2;
  const centerY = (top + bottom) / 2;
  const centerZ = (bounds.min.z + bounds.max.z) / 2;

  camera.fov = CAMERA_FOV;
  camera.aspect = aspect;
  camera.position.set(
    centerX,
    centerY + frameHeight * CAMERA_ELEVATION,
    centerZ + distance,
  );
  camera.lookAt(centerX, centerY, centerZ);
  camera.updateProjectionMatrix();
};
