export default function part1(barcodes: string[]) {
	return barcodes.reduce(
		(acc, barcode) => acc + getFewestInstructions(barcode),
		0,
	)
}

function getFewestInstructions(barcode: string): number {
	for (let len = 1; len <= barcode.length; len++) {
		if (canPrintBarcode(barcode, len)) {
			return len
		}
	}
	throw new Error(`Cannot rebuild barcode ${barcode}`)
}

function canPrintBarcode(barcode: string, len: number): boolean {
	const pattern: (string | null)[] = Array(len).fill(null)

	for (let i = 0; i < barcode.length; i++) {
		const char = barcode[i]
		if (char === '?') {
			continue
		}

		const offset = i % len
		if (pattern[offset] === null) {
			pattern[offset] = char
		} else if (pattern[offset] !== char) {
			return false
		}
	}

	return true
}
