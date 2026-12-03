export default function part2(values: string[]) {
	const table = values.map((row) => row.split(''))

	function isTree(value: string | null) {
		return value === '#'
	}

	function at(x: number, y: number) {
		if (y < 0 || y >= table.length || x < 0 || x >= table[0].length) {
			return null
		}
		return table[y][x]
	}

	function countSquares(x: number, y: number) {
		const maxWidthScan = table[0].length - x
		const maxHeightScan = table.length - y
		let total = 0

		for (let j = 0; j < maxHeightScan; j++) {
			for (let i = 1; i < maxWidthScan; i++) {
				total += isSquare(x, y, i, j) ? 1 : 0
			}
		}
		return total
	}

	function isSquare(x: number, y: number, offsetX: number, offsetY: number) {
		return (
			(offsetX !== 0 || offsetY !== 0) &&
			isTree(at(x, y)) &&
			isTree(at(x + offsetX, y + offsetY)) &&
			isTree(at(x - offsetY, y + offsetX)) &&
			isTree(at(x + offsetX - offsetY, y + offsetY + offsetX))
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
