import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const url = 'http://localhost:3000/swagger/json'
const target = 'bruno/openapi.json'

const response = await fetch(url)
const json = await response.json()

await mkdir(dirname(target), { recursive: true })
await writeFile(target, JSON.stringify(json, null, 2))
console.log('OpenAPI synced!')
