const actionStates = new Set([
  'crouch', 'stand-up', 'sit', 'get-up', 'wave', 'scratch-head',
  'gesture', 'pick-up', 'react', 'interact', 'throw', 'recover'
]);

// The caller supplies its existing scene clock and the sprite renderer.
export function createBodyAnimator(render, reducedMotion) {
  let walking = false;
  let gait = 0;
  let action;
  let previousState;
  let previousFrame;
  let previousClip;

  function draw(state, frame, clip) {
    if (state === previousState && frame === previousFrame && clip === previousClip) return;
    previousState = state;
    previousFrame = frame;
    previousClip = clip;
    render(state, frame, clip);
  }

  function drawLocomotion() {
    if (!action) draw(walking ? 'walk' : 'idle', walking ? gait : 0);
  }

  return {
    locomotion(isWalking, frame = 1) {
      walking = isWalking;
      gait = frame;
      drawLocomotion();
    },
    play(state, clip, now, onFinish) {
      if (!actionStates.has(state) || !clip?.frames?.length || !(clip.frameMs > 0)) return false;
      if (action && (clip.priority ?? 0) <= (action.clip.priority ?? 0)) return false;
      action = { state, clip, start: now, onFinish };
      draw(state, reducedMotion() ? clip.reducedFrame ?? clip.frames[0] : clip.frames[0], clip);
      return true;
    },
    update(now) {
      if (!action) return;
      const { state, clip, start, onFinish } = action;
      const index = Math.max(0, Math.floor((now - start) / clip.frameMs));
      if (index < clip.frames.length) {
        draw(state, reducedMotion() ? clip.reducedFrame ?? clip.frames[0] : clip.frames[index], clip);
        return;
      }
      action = undefined;
      drawLocomotion();
      onFinish?.();
    },
    busy: () => Boolean(action),
    reset() {
      action = undefined;
      walking = false;
      drawLocomotion();
    }
  };
}

export const jujuWave = {
  source: 'assets/jogadores/juju-aceno-v2.webp',
  cells: 3,
  cellWidth: 60,
  frames: [0, 1, 2, 1, 2, 1, 0],
  frameMs: 115,
  reducedFrame: 1
};
