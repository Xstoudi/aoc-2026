export default function part2(lines: string[]) {
	/*
	Seed: abcde
	Password start: 60
	Password length: 8
	 */

	const [, seed] = lines[0].split(': ')
	const [, offset] = lines[1].split(': ').map((x) => parseInt(x, 10))
	const [, length] = lines[2].split(': ').map((x) => parseInt(x, 10))

	const start = offset + 100_000_000_000_000

	let password = ''

	for (let i = 0; i < length; i++) {
		password += getCharAt(seed, start - 1 + i)
	}

	return password
}

function getCharAt(seed: string, index: number): string {
	while (index >= seed.length) {
		/*
			for seed of length s, buffer length after step n is:
		 		L(n) = s + (n(n+1))/2
	 	*/
		const n = Math.ceil((Math.sqrt(1 + 8 * (index - seed.length + 1)) - 1) / 2)

		const previousLength = seed.length + (n * (n - 1)) / 2
		const position = index - previousLength

		index = 2 * n - 2 - position
	}

	return seed[index]
}
