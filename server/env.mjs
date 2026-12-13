import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

function parseValue(rawValue) {
  const value = rawValue.trim()
  const quote = value[0]

  if ((quote === '"' || quote === "'") && value.at(-1) === quote) {
    const inner = value.slice(1, -1)
    return quote === '"'
      ? inner.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
      : inner
  }

  return value.replace(/\s+#.*$/, '').trim()
}

export function loadEnvironment(filePath = resolve(process.cwd(), '.env')) {
  const fileEnvironment = {}
  if (existsSync(filePath)) {
    for (const line of readFileSync(filePath, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
      if (match) fileEnvironment[match[1]] = parseValue(match[2])
    }
  }

  return { ...fileEnvironment, ...process.env }
}
