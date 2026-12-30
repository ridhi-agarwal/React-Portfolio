/*
  Every pose is a set of angles in degrees: 0 hangs straight down, positive swings to the right.
  Limbs are [upper part, lower part]. To add or change a move, only edit the angles.
*/
export const POSES = {
  reach: { name: 'Reach', lean: 0, leftArm: [-150, -168], rightArm: [150, 168], leftLeg: [-14, -14], rightLeg: [14, 14] },
  pop: { name: 'Pop', lean: 10, leftArm: [-62, 48], rightArm: [118, 170], leftLeg: [-24, -8], rightLeg: [10, 26] },
  kick: { name: 'Kick', lean: -14, leftArm: [-82, -104], rightArm: [78, 58], leftLeg: [-6, 6], rightLeg: [66, 58] },
  drop: { name: 'Drop', lean: 0, leftArm: [-70, -150], rightArm: [70, 150], leftLeg: [-68, 12], rightLeg: [68, -12] },
}

const GROUND = 150
const LENGTH = { body: 40, arm: 19, leg: 25 }

const flat = ({ lean, leftArm, rightArm, leftLeg, rightLeg }) => [lean, ...leftArm, ...rightArm, ...leftLeg, ...rightLeg]
export const anglesOf = (id) => flat(POSES[id])

function reach([x, y], angle, length) {
  const turn = (angle * Math.PI) / 180
  return [x + Math.sin(turn) * length, y + Math.cos(turn) * length]
}

// Turns angles into the lines and head to draw, with the lowest foot always on the ground.
export function skeleton([lean, ...limbs]) {
  const hip = [0, 0]
  const neck = reach(hip, 180 - lean, LENGTH.body)
  const shoulder = reach(hip, 180 - lean, LENGTH.body - 5)
  const head = reach(hip, 180 - lean, LENGTH.body + 10)

  const limb = (from, upper, lower, length) => {
    const middle = reach(from, upper, length)
    return [[from, middle], [middle, reach(middle, lower, length)]]
  }
  const lines = [
    [hip, neck],
    ...limb(shoulder, limbs[0], limbs[1], LENGTH.arm),
    ...limb(shoulder, limbs[2], limbs[3], LENGTH.arm),
    ...limb(hip, limbs[4], limbs[5], LENGTH.leg),
    ...limb(hip, limbs[6], limbs[7], LENGTH.leg),
  ]

  const drop = GROUND - Math.max(...lines.flat().map(([, y]) => y))
  const place = ([x, y]) => [x + 70, y + drop]
  return { head: place(head), lines: lines.map((line) => line.map(place)) }
}
