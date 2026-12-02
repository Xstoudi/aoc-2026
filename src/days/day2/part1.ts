export default function part1(values: string[]) {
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
	for (const nextWaypoint of sequence) {
		const distance = waypointDistance(currentWaypoint, nextWaypoint)
		total += distance
		currentWaypoint = nextWaypoint
	}

	return total
}
