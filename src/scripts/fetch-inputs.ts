import { writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ky from 'ky'
import { listDays } from '../utils.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))

const session = process.env.AOC_SESSION
if (session === undefined) throw new Error('AOC_SESSION is not set')

const year = process.env.AOC_YEAR
if (year === undefined) throw new Error('AOC_YEAR is not set')

const days = await listDays()

for (const day of days) {
	const result = await ky
		.get(`https://adventofcode.com/${year}/day/${day}/input`, {
			headers: { Cookie: `session=${session}` },
		})
		.text()
	await writeFile(
		join(__dirname, '..', 'days', `day${day}`, 'input.txt'),
		result,
	)
}
