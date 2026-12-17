import { init } from 'z3-solver'

export default async function part2(lines: string[]) {
	const { Context } = await init()
	const { Real, Solver } = new Context('day7')
	const solver = new Solver()

	function position(label: string) {
		return [Real.const(label + '_x'), Real.const(label + '_y')] as const
	}

	for (const [label, instruction] of parseInstructions(lines)) {
		const [x, y] = position(label)

		if (instruction.operator === 'between') {
			const [a, b] = instruction.labels
			const [ax, ay] = position(a)
			const [bx, by] = position(b)
			solver.add(x.mul(2).eq(ax.add(bx)), y.mul(2).eq(ay.add(by)))
		} else if (instruction.operator === 'at') {
			const [px, py] = instruction.position
			solver.add(x.eq(px), y.eq(py))
		} else {
			const [dx, dy] = instruction.offset
			const [fx, fy] = position(instruction.from)
			solver.add(x.eq(fx.add(dx)), y.eq(fy.add(dy)))
		}
	}

	if ((await solver.check()) !== 'sat') {
		throw new Error('Could not solve for X')
	}

	const [x, y] = position('X')
	const model = solver.model()
	const px = model.eval(x, true)
	const py = model.eval(y, true)
	return [px.asString(), py.asString()].join(',')
}

type Label = string
type Position = [number, number]

type Instruction =
	| { operator: 'between'; labels: [Label, Label] }
	| { operator: 'offset'; from: Label; offset: Position }
	| { operator: 'at'; position: Position }

export function* parseInstructions(
	lines: string[],
): Generator<[Label, Instruction]> {
	for (const line of lines) {
		if (line.includes('is at')) {
			const [key, rawPosition] = line.split(' is at ')
			yield [
				key,
				{
					operator: 'at',
					position: rawPosition
						.split(',')
						.map((component) => parseInt(component, 10)) as Position,
				},
			]
			continue
		}
		if (line.includes('between')) {
			const [key, fromPart] = line.split(' is between ')
			const [a, b] = fromPart.split(' and ')
			yield [key, { operator: 'between', labels: [a, b] }]
			continue
		}

		const [key, remainingPart] = line.split(' is ')
		const [positionToParse, fromKey] = remainingPart.split(' from ')

		yield [
			key,
			{
				operator: 'offset',
				from: fromKey,
				offset: positionToParse
					.split(',')
					.map((component) => parseInt(component, 10)) as Position,
			},
		]
	}
}
