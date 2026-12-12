import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const DSH_03_RANGE = '^0.3.0-rc.1'

test('the published host contract targets DSH 0.3 only', () => {
  assert.equal(manifest.engines?.dsh, DSH_03_RANGE)
  assert.equal(manifest.engines?.node, '^24.22.3 || >=26.13.1')
  for (const name of ['@deepseek-ai/dsh-tools', '@deepseek-ai/dsh-skill', '@deepseek-ai/dsh-llm']) {
    assert.equal(manifest.peerDependencies?.[name], DSH_03_RANGE, name)
  }
  assert.equal(manifest.peerDependencies?.['@deepseek-ai/cordis'], '^4.2.0')
  assert.equal(manifest.peerDependencies?.['@deepseek-ai/schemastery'], '>=3.20.0 <4')
  assert.equal(manifest.peerDependenciesMeta?.['@deepseek-ai/dsh-llm']?.optional, true)
  assert.equal(manifest.peerDependenciesMeta?.['@modelcontextprotocol/client']?.optional, true)
  assert.equal(manifest.dsh?.bundle?.patch, './cordis.yml')
  assert.ok(existsSync(join(root, manifest.dsh.bundle.patch)))
})

test('0.4.1 ships its release note and keeps no DSH 0.2 support declaration', () => {
  assert.equal(manifest.version, '0.4.1')
  assert.ok(manifest.files.includes('docs/release-notes-0.4.1.md'))
  const dshFields = [manifest.engines?.dsh, ...Object.entries(manifest.peerDependencies ?? {})
    .filter(([name]) => name === '@deepseek-ai/dsh' || name.startsWith('@deepseek-ai/dsh-'))
    .map(([, range]) => range)]
  assert.ok(dshFields.every((range) => typeof range === 'string' && !range.includes('0.2')))
})
