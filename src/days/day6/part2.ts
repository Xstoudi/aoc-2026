type Graph = Map<number, Set<number>>
type Grid = number[][]
type Position = [number, number]

export default function part2(lines: string[]) {
	const graph: Graph = buildGraph(lines)
	const size = Math.sqrt(graph.size)
	if (!Number.isInteger(size)) {
		throwIt('Graph is not a square')
	}

	let grid: Grid = Array.from({ length: size }, () => Array(size).fill(-1))

	const cornerId = graph
		.entries()
		.find(([, neighbors]) => neighbors.size === 2)[0]
	grid[0][0] = cornerId

	const visited = new Set([cornerId])

	for (let i = 1; i < size; i++) {
		const cell =
			graph
				.get(grid[0][i - 1])
				?.values()
				.find((neighbor) => {
					const connections = graph.get(neighbor)
					return (
						!visited.has(neighbor) &&
						connections !== undefined &&
						connections.size < 4
					)
				}) ?? throwIt(`No border cell found at (0, ${i})`)

		grid[0][i] = cell
		visited.add(cell)
	}

	for (let x = 1; x < size; x++) {
		for (let y = 0; y < size; y++) {
			const cell =
				graph
					.get(grid[x - 1][y])
					?.values()
					.find((neighbor) => !visited.has(neighbor)) ??
				throwIt(`No cell found at (${x}, ${y})`)

			grid[x][y] = cell
			visited.add(cell)
		}
	}

	for (let i = 0; i < 4; i++) {
		const offset = getOffset(grid)
		if (offset) {
			return extractAnswer(grid, offset)
		}

		const flippedX = flip(grid, true, false)
		const offsetX = getOffset(flippedX)
		if (offsetX) {
			return extractAnswer(flippedX, offsetX)
		}

		const flippedY = flip(grid, false, true)
		const offsetY = getOffset(flippedY)
		if (offsetY) {
			return extractAnswer(flippedY, offsetY)
		}

		const flippedXY = flip(grid, true, true)
		const offsetXY = getOffset(flippedXY)
		if (offsetXY) {
			return extractAnswer(flippedXY, offsetXY)
		}

		grid = rotate(grid)
	}
}

function getOffset(grid: Grid): [number, number] | undefined {
	const expected1 = [47, 30]
	const expected2 = [29, 59]
	const expected3 = [56, 35]

	const pointA = find(grid, 1)
	const offset: [number, number] = [
		expected1[0] - pointA[0],
		expected1[1] - pointA[1],
	]

	const pointB = find(grid, 2)
	const pointC = find(grid, 3)

	if (
		pointB[0] + offset[0] !== expected2[0] ||
		pointB[1] + offset[1] !== expected2[1] ||
		pointC[0] + offset[0] !== expected3[0] ||
		pointC[1] + offset[1] !== expected3[1]
	) {
		return undefined
	}

	return offset
}

function extractAnswer(grid: Grid, offset: [number, number]) {
	const point = find(grid, 2026)!

	return [point[0] + offset[0], point[1] + offset[1]].join(',')
}

function flip(grid: Grid, flipX: boolean, flipY: boolean) {
	const newGrid: Grid = Array.from({ length: grid.length }, () =>
		Array(grid.length).fill(-1),
	)
	for (let x = 0; x < grid.length; x++) {
		for (let y = 0; y < grid.length; y++) {
			newGrid[x][y] =
				grid[flipX ? grid.length - x - 1 : x][flipY ? grid.length - y - 1 : y]
		}
	}
	return newGrid
}

function rotate(grid: Grid) {
	const newGrid: Grid = Array.from({ length: grid.length }, () =>
		Array(grid.length).fill(-1),
	)
	for (let x = 0; x < grid.length; x++) {
		for (let y = 0; y < grid.length; y++) {
			newGrid[x][y] = grid[grid.length - y - 1][x]
		}
	}
	return newGrid
}

function find(grid: Grid, identifier: number): Position {
	for (let x = 0; x < grid.length; x++) {
		for (let y = 0; y < grid.length; y++) {
			if (grid[x][y] === identifier) {
				return [x, y]
			}
		}
	}

	throw new Error('not found')
}

function buildGraph(lines: string[]) {
	const graph = new Map<number, Set<number>>()
	for (const line of lines) {
		const [lineId, content] = line.split('-')
		const neighbors = content.split(',').map((n) => parseInt(n, 10))
		for (const neighbor of neighbors) {
			connect(parseInt(lineId, 10), neighbor, graph)
		}
	}
	return graph
}

function connect(node: number, neighbor: number, graph: Graph) {
	if (!graph.has(node)) graph.set(node, new Set())
	if (!graph.has(neighbor)) graph.set(neighbor, new Set())

	graph.get(node)!.add(neighbor)
	graph.get(neighbor)!.add(node)
}

function throwIt(message: string): never {
	throw new Error(message)
}
