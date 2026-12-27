import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
globalThis.window = new JSDOM('').window;
globalThis.document = window.document;
const { formatDescriptionToHtml, plainTextToHtml, sanitizeHtml } = await import('../src/lib/sanitize.ts');
const { validateBackup } = await import('../src/lib/backup.ts');

test('rich text keeps formatting and removes active content', () => {
  assert.equal(formatDescriptionToHtml('<b onclick="x">ok</b><img src="remote"><script>x</script>'), '<b>ok</b>');
  assert.equal(sanitizeHtml('<a href="data:text/plain,test">text</a>'), '<a>text</a>');
  assert.match(sanitizeHtml('<a href="https://example.org">ok</a>'), /noopener noreferrer/);
});
test('plain text and OCR stay literal', () => {
  assert.equal(plainTextToHtml('<b>&'), '<p>&lt;b&gt;&amp;</p>');
});
test('backup rejects remote images, duplicate IDs and malformed fields', () => {
  const note = { id: '1', title: '', description: '', color: 'default', createdAt: '2026-01-01', updatedAt: '2026-01-01' };
  validateBackup([note]);
  assert.throws(() => validateBackup([note, note]));
  for (const fields of [{ images: ['https://example.org/image'] }, { title: {} }, { links: ['file:///'] }]) {
    assert.throws(() => validateBackup([{ ...note, ...fields }]));
  }
});
