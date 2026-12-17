export default function part1(lines: string[]) {
	/*
	Seed: abcde
	Password start: 60
	Password length: 8
	 */

	const [, seed] = lines[0].split(': ')
	const [, offset] = lines[1].split(': ').map((x) => parseInt(x, 10))
	const [, length] = lines[2].split(': ').map((x) => parseInt(x, 10))

	let buffer = seed
	let i = 0
	while (buffer.length < length + offset) {
		const partToAppend = buffer
			.slice(i, i + i + 1)
			.split('')
			.toReversed()
			.join('')

		i++
		buffer += partToAppend
	}

	return buffer.slice(offset - 1, offset + length - 1)
}
