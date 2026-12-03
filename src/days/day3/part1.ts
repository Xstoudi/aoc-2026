export default function part1(values: string[]) {
	const table = values.map((row) => row.split(''))

	function isTree(value: string) {
		return value === '#'
	}

	function at(x: number, y: number) {
		return table[y][x]
	}

	function countSquares(x: number, y: number) {
		const maxWidthScan = table[0].length - x
		const maxHeightScan = table.length - y

		const maxScan = Math.min(maxWidthScan, maxHeightScan)

		let total = 0
		for (let i = 1; i < maxScan; i++) {
			total += isSquare(x, y, i) ? 1 : 0
		}
		return total
	}

	function isSquare(x: number, y: number, size: number) {
		return (
			isTree(at(x, y)) &&
			isTree(at(x + size, y)) &&
			isTree(at(x, y + size)) &&
			isTree(at(x + size, y + size))
		)
	}

	let total = 0
	for (let y = 0; y < values.length; y++) {
		for (let x = 0; x < values[y].length; x++) {
			const cell = at(x, y)
			if (isTree(cell)) {
				total += countSquares(x, y)
			}
		}
	}
	return total
}
