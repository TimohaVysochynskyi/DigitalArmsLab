import { MathUtils, type Box3, type PerspectiveCamera } from "three";

import {
  CAMERA_ELEVATION,
  CAMERA_FOV,
  FRAME_BOTTOM_CROP,
  FRAME_SIDE_MARGIN,
  FRAME_TOP_MARGIN,
  POSTER_ASPECT,
} from "./guide.config";

/** Кадр — постер аспекту guide.webp, вписаний у канвас як object-fit: contain:
    модель і картинка займають ті самі пікселі за будь-якого розміру. */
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
    Math.max(
      frameHeight / 2 / tanHalf,
      frameWidth / 2 / (tanHalf * POSTER_ASPECT),
    ) +
    (bounds.max.z - bounds.min.z) / 2;

  const centerX = (bounds.min.x + bounds.max.x) / 2;
  const centerY = (top + bottom) / 2;
  const centerZ = (bounds.min.z + bounds.max.z) / 2;

  // Канвас вужчий за постер — постер на всю ширину, кадр розширюється по вертикалі.
  const posterScale = Math.max(1, POSTER_ASPECT / aspect);

  camera.fov = MathUtils.radToDeg(2 * Math.atan(tanHalf * posterScale));
  camera.aspect = aspect;
  camera.position.set(
    centerX,
    centerY + frameHeight * CAMERA_ELEVATION,
    centerZ + distance,
  );
  camera.lookAt(centerX, centerY, centerZ);
  camera.updateProjectionMatrix();
};
