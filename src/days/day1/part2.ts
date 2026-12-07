export default function part2(values: string[]) {
	const counters = new Map<string, number>()
	for (let i = 0; i < values.length; i++) {
		counters.set(values[i], (counters.get(values[i]) ?? 0) + 1)
	}

	const threeLeastCommon = Array.from(counters.entries())
		.sort((a, b) => a[1] - b[1])
		.slice(0, 3)
		.map(([value, _count]) => value)

	return threeLeastCommon.reduce((acc, value) => acc * parseInt(value, 10), 1)
}
