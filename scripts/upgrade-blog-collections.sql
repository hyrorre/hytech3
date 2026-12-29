-- Existing EmDash blog databases only. Keep custom routes and unrelated
-- collection features. No article, page, widget or menu content is re-seeded.
UPDATE _emdash_collections
SET url_pattern = '/' || slug || '/{slug}',
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug IN ('posts', 'pages') AND (url_pattern IS NULL OR url_pattern = '');

UPDATE _emdash_collections
SET supports = json_insert(coalesce(supports, '[]'), '$[#]', 'preview'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug IN ('posts', 'pages')
  AND NOT EXISTS (SELECT 1 FROM json_each(supports) WHERE value = 'preview');

UPDATE _emdash_collections
SET supports = json_insert(coalesce(supports, '[]'), '$[#]', 'seo'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'pages'
  AND NOT EXISTS (SELECT 1 FROM json_each(supports) WHERE value = 'seo');

UPDATE _emdash_collections
SET has_seo = 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'pages' AND has_seo = 0;
