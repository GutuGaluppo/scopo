import type { BrickColor } from '../components/Brick/Brick'

// Each brief step is drawn as one piece of the build. The colour only tells pieces apart.
// Step 1 is red everywhere: the first answer is the red hero piece.
const cycle: BrickColor[] = ['red', 'blue', 'yellow', 'white']

export const stepPiece = (index: number): BrickColor => cycle[index % cycle.length]
