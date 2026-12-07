export default function part2(values: string[]) {
	const sequence = values[0].split('')
	const waypointsOrder = 'roygbv'.split('')

	function waypointDistance(from: string, to: string) {
		const waypointIndex = waypointsOrder.indexOf(from)
		const nextWaypointIndex = waypointsOrder.indexOf(to)

		const diff = nextWaypointIndex - waypointIndex
		return diff <= 0 ? diff + waypointsOrder.length : diff
	}

	let total = 0
	let currentWaypoint = 'r'

	while (sequence.length > 0) {
		const orderedSequence = sequence
			.map((element, index) => ({ element, index }))
			.toSorted((a, b) => {
				const distanceToA = waypointDistance(currentWaypoint, a.element)
				const distanceToB = waypointDistance(currentWaypoint, b.element)

				return distanceToA < distanceToB ? 1 : -1
			})
		const nextWaypoint = sequence.splice(orderedSequence[0].index, 1)[0]
		total += waypointDistance(currentWaypoint, nextWaypoint)
		currentWaypoint = nextWaypoint
	}

	return total
}
