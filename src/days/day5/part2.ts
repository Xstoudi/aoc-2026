export default function part2(lines: string[]) {
	const buttons = lines[0]
		.slice(1, -1)
		.split('] [')
		.map((button) => {
			if (button.startsWith('/')) {
				return {
					button,
					callback: (value: number) =>
						Math.floor(value / parseInt(button.slice(1), 10)),
				}
			}
			if (button.startsWith('*')) {
				return {
					button,
					callback: (value: number) => value * parseInt(button.slice(1), 10),
				}
			}
			if (button === 'bksp') {
				return {
					button,
					callback: (value: number) =>
						parseInt(String(value).slice(0, -1) || '0', 10),
				}
			}
			if (button === 'oct') {
				return {
					button,
					callback: (value: number) => parseInt(value.toString(8), 10),
				}
			}
			if (button.includes('->')) {
				const [a, b] = button.split('->').map((x) => parseInt(x, 10))
				return {
					button,
					callback: (value: number) =>
						parseInt(String(value).replaceAll(a.toString(), b.toString()), 10),
				}
			}
			return {
				button,
				callback: (value: number) => parseInt(`${value}${button}`, 10),
			}
		})

	const possibilities = new Set<number>()
	const queue = [0]
	let index = 0

	while (index < queue.length) {
		const value = queue[index++]

		for (const { callback } of buttons) {
			const result = callback(value)

			const next = String(result).length > 4 ? value : result

			if (!possibilities.has(next)) {
				possibilities.add(next)
				queue.push(next)
			}
		}
	}

	return possibilities.values().reduce((acc, value) => acc + value, 0)
}
