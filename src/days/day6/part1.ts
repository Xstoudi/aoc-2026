type Graph = Map<number, Set<number>>

export default function part1(lines: string[]) {
	const graph = buildGraph(lines)
	while (graph.size > 1) {
		const border = extractBorder(graph)
		peel(border, graph)
	}
	return [...graph.keys()][0]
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

function extractBorder(graph: Graph) {
	const neighborsCount = [...graph.entries()]
		.toSorted(([, a], [, b]) => a.size - b.size)
		.map(([, x]) => x.size)

	const smaller = neighborsCount[0]
	if (neighborsCount.length === 1) {
		return []
	}

	const border = graph
		.entries()
		.filter(([, connections]) => connections.size === smaller)
		.map(([x]) => x)
	return [...border]
}

function peel(border: number[], graph: Graph) {
	for (const cellId of border) {
		graph.delete(cellId)
		graph.forEach((value) => {
			value.delete(cellId)
		})
	}
}

function connect(node: number, neighbor: number, graph: Graph) {
	graph.getOrInsert(node, new Set()).add(neighbor)
	graph.getOrInsert(neighbor, new Set()).add(node)
}
