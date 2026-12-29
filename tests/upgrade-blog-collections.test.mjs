import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'

const sql = readFileSync(new URL('../scripts/upgrade-blog-collections.sql', import.meta.url), 'utf8')
const seed = JSON.parse(readFileSync(new URL('../seed/seed.json', import.meta.url), 'utf8'))

test('upgrading the previous blog settings matches a fresh seed and is repeatable', (t) => {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(`
    CREATE TABLE _emdash_collections (slug TEXT PRIMARY KEY, url_pattern TEXT, supports TEXT, has_seo INTEGER, updated_at TEXT);
    INSERT INTO _emdash_collections VALUES
      ('posts', NULL, '["drafts","revisions","search","seo"]', 1, 'original'),
      ('pages', '', '["drafts","revisions","search"]', 0, 'original'),
      ('other', NULL, NULL, 0, 'original');
  `)
  const get = db.prepare('SELECT * FROM _emdash_collections WHERE slug = ?')
  const unrelated = get.get('other')
  db.exec(sql)

  for (const slug of ['posts', 'pages']) {
    const actual = get.get(slug)
    const expected = seed.collections.find((collection) => collection.slug === slug)
    assert.equal(actual.url_pattern, expected.urlPattern)
    assert.deepEqual(JSON.parse(actual.supports).sort(), [...expected.supports].sort())
    assert.equal(actual.has_seo, 1)
  }
  assert.deepEqual(get.get('other'), unrelated)

  const changes = db.prepare('SELECT total_changes() AS count')
  const firstRun = changes.get().count
  db.exec(sql)
  assert.equal(changes.get().count, firstRun)

  db.exec(`UPDATE _emdash_collections SET url_pattern = '/about/{slug}', supports = '["custom"]' WHERE slug = 'pages'`)
  db.exec(sql)
  const pages = get.get('pages')
  assert.equal(pages.url_pattern, '/about/{slug}')
  assert.deepEqual(JSON.parse(pages.supports).sort(), ['custom', 'preview', 'seo'])
})
