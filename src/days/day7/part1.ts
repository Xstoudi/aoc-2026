type Label = string
type Position = [number, number]

type Instruction =
	| { operator: 'between'; labels: [Label, Label] }
	| { operator: 'offset'; from: Label; offset: Position }
	| { operator: 'at'; position: Position }

export default function part1(lines: string[]) {
	const instructions = new Map<string, Instruction>()

	for (const line of lines) {
		if (line.includes('is at')) {
			const [key, rawPosition] = line.split(' is at ')
			instructions.set(key, {
				operator: 'at',
				position: rawPosition
					.split(',')
					.map((component) => parseInt(component, 10)) as Position,
			})
			continue
		}
		if (line.includes('between')) {
			const [key, fromPart] = line.split(' is between ')
			const [a, b] = fromPart.split(' and ')
			instructions.set(key, { operator: 'between', labels: [a, b] })
			continue
		}

		const [key, remainingPart] = line.split(' is ')
		const [positionToParse, fromKey] = remainingPart.split(' from ')

		instructions.set(key, {
			operator: 'offset',
			from: fromKey,
			offset: positionToParse
				.split(',')
				.map((component) => parseInt(component, 10)) as Position,
		})
	}

	const computeQueue: Label[] = ['SHOVEL']
	while (computeQueue.length > 0) {
		const toCompute = computeQueue[computeQueue.length - 1]
		const instruction =
			instructions.get(toCompute) ??
			throwIt(`Instruction not found ${toCompute}`)
		if (instruction.operator === 'at') {
			computeQueue.pop()
			continue
		}
		if (instruction.operator === 'between') {
			const [a, b] = instruction.labels

			const instructionA =
				instructions.get(a) ?? throwIt(`Instruction not found ${a}`)
			const instructionB =
				instructions.get(b) ?? throwIt(`Instruction not found ${b}`)

			if (instructionA.operator !== 'at' || instructionB.operator !== 'at') {
				if (instructionB.operator !== 'at') {
					computeQueue.push(b)
				}

				if (instructionA.operator !== 'at') {
					computeQueue.push(a)
				}

				continue
			}

			computeQueue.pop()
			instructions.set(toCompute, {
				operator: 'at',
				position: [
					(instructionA.position[0] + instructionB.position[0]) / 2,
					(instructionA.position[1] + instructionB.position[1]) / 2,
				],
			})
		}
		if (instruction.operator === 'offset') {
			const offsetReference =
				instructions.get(instruction.from) ??
				throwIt(`Instruction not found ${instruction.from}`)
			if (offsetReference.operator !== 'at') {
				computeQueue.push(instruction.from)
				continue
			}

			instructions.set(toCompute, {
				operator: 'at',
				position: [
					offsetReference.position[0] + instruction.offset[0],
					offsetReference.position[1] + instruction.offset[1],
				],
			})
			computeQueue.pop()
		}
	}

	const shovel = instructions.get('SHOVEL') ?? throwIt('Shovel not found')
	if (shovel.operator !== 'at') {
		throw new Error('Shovel not resolved...')
	}

	return shovel.position.join(',')
}

function throwIt(message: string): never {
	throw new Error(message)
}
