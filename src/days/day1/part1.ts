export default function part1(values: string[]) {
	const counters = new Map<string, number>()
	for (let i = 0; i < values.length; i++) {
		counters.set(values[i], (counters.get(values[i]) ?? 0) + 1)
	}

	const threeMostCommon = Array.from(counters.entries())
		.sort((a, b) => b[1] - a[1])
		.slice(0, 3)
		.map(([value, _count]) => value)

	return threeMostCommon.reduce((acc, value) => acc * parseInt(value, 10), 1)
}
