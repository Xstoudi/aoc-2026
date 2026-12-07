export default function part1(lines: string[]) {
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
	for (let i = 0; i < buttons.length; i++) {
		for (let j = 0; j < buttons.length; j++) {
			for (let k = 0; k < buttons.length; k++) {
				const combinations = [
					[buttons[i]],
					[buttons[i], buttons[j]],
					[buttons[i], buttons[j], buttons[k]],
				]

				for (const combination of combinations) {
					const result = compose(combination.map(({ callback }) => callback))(0)
					possibilities.add(result)
				}
			}
		}
	}

	return possibilities.values().reduce((acc, value) => acc + value, 0)
}

function compose(fns: ((value: number) => number)[]) {
	return (value: number) => fns.reduce((acc, fn) => fn(acc), value)
}
