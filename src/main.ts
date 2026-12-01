import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Table } from 'console-table-printer'
import { listDays } from './utils.ts'

const runRequest = process.argv[2] ? parseInt(process.argv[2], 10) : null

const days = await listDays()
const daysToRun = days
	.filter((day) => runRequest === null || day === runRequest)
	.toSorted((a, b) => a - b)

const table = new Table({
	title: `🎄 Advent of Code 2026 🎄`,
	columns: [
		{
			name: 'day',
			title: 'Day',
			alignment: 'center',
		},
		{
			name: 'name',
			title: 'Name',
			alignment: 'center',
		},
		{
			name: 'part',
			title: 'Part',
			alignment: 'center',
		},
		{
			name: 'result',
			title: 'Result',
			alignment: 'right',
			color: 'green',
		},
		{
			name: 'time',
			title: 'Time',
			alignment: 'center',
		},
	],
})

for (const day of daysToRun) {
	const folderName = `days/day${day}`
	const input = (
		await readFile(join(import.meta.dirname, folderName, `input.txt`), 'utf8')
	)
		.split('\n')
		.filter((line) => line.length > 0)

	const { name, part1, part2 } = (await import(`./${folderName}/meta.ts`))
		.default as {
		part1: (input: string[]) => Promise<number>
		part2: (input: string[]) => Promise<number>
		name: string
	}

	table.addRow({ day, name, part: 1, ...(await runPart(part1, input)) })
	table.addRow(
		{ part: 2, ...(await runPart(part2, input)) },
		{ separator: true },
	)
}

table.printTable()

async function runPart(
	fn: (input: string[]) => Promise<number>,
	input: string[],
) {
	const startTime = process.hrtime.bigint()
	const result = await fn(input)
	const endTime = process.hrtime.bigint()
	const timeNs = endTime - startTime

	const timeInMs = (timeNs + 500_000n) / 1_000_000n // Round to nearest ms
	const seconds = timeInMs / 1_000n
	const milliseconds = timeInMs % 1_000n

	const time =
		seconds > 0n ? `${seconds}s ${milliseconds}ms` : `${milliseconds}ms`

	return { result, time }
}
