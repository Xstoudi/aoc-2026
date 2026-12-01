import { readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

export async function listDays() {
	const folders = await readdir(join(__dirname, 'days'))
	return Promise.all(
		folders
			.filter((file) => file.startsWith('day'))
			.map((folder) => folder.slice(3))
			.map((num) => parseInt(num, 10)),
	)
}
