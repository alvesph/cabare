export const worldWidth = 1280;
export const worldHeight = 600;

export function fitWorld(width, height) {
  const scale = Math.min(width / worldWidth, height / worldHeight);
  return {
    scale,
    left: (width - worldWidth * scale) / 2,
    top: (height - worldHeight * scale) / 2
  };
}

export function attachViewport(viewport, scene) {
  scene.style.setProperty('--world-width', `${worldWidth}px`);
  scene.style.setProperty('--world-height', `${worldHeight}px`);
  function fit() {
    const { scale, left, top } = fitWorld(viewport.clientWidth, viewport.clientHeight);
    if (scale <= 0) return;
    scene.style.setProperty('--world-scale', scale);
    scene.style.setProperty('--world-left', `${left}px`);
    scene.style.setProperty('--world-top', `${top}px`);
    viewport.style.setProperty('--stage-x', `${left}px`);
    viewport.style.setProperty('--stage-y', `${top}px`);
  }
  new ResizeObserver(fit).observe(viewport);
  return fit;
}

export function toWorld(scene, clientX, clientY) {
  const rect = scene.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * worldWidth / rect.width,
    y: (clientY - rect.top) * worldHeight / rect.height
  };
}

export function worldBounds(scene, element = scene) {
  if (element === scene) return { left: 0, top: 0, right: worldWidth, bottom: worldHeight, width: worldWidth, height: worldHeight };
  const stage = scene.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  // DOMRect includes the camera transform. Convert dimensions and positions together.
  const scale = stage.width / worldWidth;
  return {
    left: (rect.left - stage.left) / scale,
    top: (rect.top - stage.top) / scale,
    right: (rect.right - stage.left) / scale,
    bottom: (rect.bottom - stage.top) / scale,
    width: rect.width / scale,
    height: rect.height / scale
  };
}

export function walkwayX(point, walkway) {
  if (point.x < walkway.left || point.x > walkway.right || point.y < walkway.top || point.y > walkway.bottom) return null;
  return point.x * 100 / worldWidth;
}

export function stopBeforeObstacle(start, target, laneY, halfWidth, solids) {
  const direction = Math.sign(target - start);
  if (!direction) return target;
  for (const { left, right, top, bottom } of solids) {
    if (laneY < top || laneY > bottom) continue;
    if (direction > 0 && start <= left - halfWidth) target = Math.min(target, left - halfWidth);
    if (direction < 0 && start >= right + halfWidth) target = Math.max(target, right + halfWidth);
  }
  return target;
}
