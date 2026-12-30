/*
  Fails if app code contains a raw colour or skips a tier by using a --base-* primitive.
  Colours belong in tokens/. ESLint shows the same problem in the editor for .js and .jsx files.
*/
import fs from 'node:fs'

const ROOT = new URL('../', import.meta.url)
const GENERATED = ['src/styles/tokens.css', 'src/lib/tokens.ts']
const RULES = [
  [/(?<![&\w/])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b/gi, 'raw hex colour'],
  [/\b(?:rgb|hsl|oklch|oklab|lab|lch|hwb)a?\(/gi, 'raw colour'],
  [/--base-[\w-]+/g, 'primitive token'],
]

const files = ['index.html', ...['src', 'public', 'content'].flatMap((dir) =>
  fs.readdirSync(new URL(dir, ROOT), { recursive: true }).map((file) => `${dir}/${file.replaceAll('\\', '/')}`))]
  .filter((file) => /\.(css|jsx?|tsx?|html)$/.test(file) && !GENERATED.includes(file))

let found = 0
for (const file of files) {
  fs.readFileSync(new URL(file, ROOT), 'utf8').split('\n').forEach((line, i) => {
    for (const [pattern, name] of RULES) {
      for (const [match] of line.matchAll(pattern)) {
        found += 1
        console.error(`${file}:${i + 1}  ${name} "${match}". Use a semantic or component token instead.`)
      }
    }
  })
}
if (found > 0) process.exit(1)
console.log(`Colours checked: ${files.length} files, no raw colours`)
