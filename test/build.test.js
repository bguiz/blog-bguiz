const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');
const parse = require('../src/transforms/parse-transform');

const dist = path.join(__dirname, '..', 'dist');

function documentFromHtml(html) {
  return new JSDOM(html).window.document;
}

function builtDocument(file) {
  return documentFromHtml(fs.readFileSync(path.join(dist, file), 'utf8'));
}

test('article enhancements preserve their rendering contract', () => {
  const html = '<!doctype html><html><body><main><article>' +
    '<h2>A heading &amp; more</h2><h3>Another heading</h3>' +
    '<img src="/image.png" title="A caption" alt="Example">' +
    '<img src="/plain.png" alt="Plain">' +
    '<iframe src="https://example.com/video" allowfullscreen></iframe>' +
    '<iframe src="https://example.com/other"></iframe>' +
    '</article></main></body></html>';
  const doc = documentFromHtml(parse(html, '/post/index.html'));
  const heading = doc.querySelector('h2');
  assert.equal(heading.id, 'heading-a-heading-and-more');
  assert.equal(heading.querySelector('a.heading-permalink').getAttribute('href'), `#${heading.id}`);
  assert.ok(doc.querySelector('h3 a.heading-permalink'));
  assert.equal(doc.querySelector('figure img').getAttribute('loading'), 'lazy');
  assert.equal(doc.querySelector('figure img').getAttribute('title'), null);
  assert.equal(doc.querySelector('figure figcaption').textContent, 'A caption');
  assert.equal(doc.querySelector('img[src="/plain.png"]').getAttribute('loading'), 'lazy');
  assert.ok(doc.querySelector('.video-player iframe[allowfullscreen]'));
  assert.equal(doc.querySelector('iframe[src="https://example.com/other"]').parentElement.tagName, 'ARTICLE');
  assert.equal(parse('plain text', '/feed.xml'), 'plain text');
  const noArticle = '<!doctype html><html><body><main><h2>Unchanged</h2></main></body></html>';
  assert.equal(parse(noArticle, '/index.html'), noArticle);
  const escaped = '<html><body><main><article><h2>Title</h2>' +
    '<a href="/share?text=Let&amp;amp;#39;s">Share</a></article></main></body></html>';
  assert.equal(documentFromHtml(parse(escaped, '/index.html')).querySelector('article > a').getAttribute('href'),
    '/share?text=Let&amp;#39;s');
});

test('generated pages, search, feed, admin and presentations remain available', () => {
  const post = builtDocument('2015/10/06/haxe-for-javascripters/index.html');
  assert.ok(post.querySelector('main article figure img[loading="lazy"]'));
  assert.ok(post.querySelector('main article figure figcaption'));
  assert.ok(post.querySelector('main article h2[id] a.heading-permalink'));
  const video = builtDocument('post/78296545254/fish-slapping-dance-monty-python-legacy/index.html');
  assert.ok(video.querySelector('main article .video-player iframe[allowfullscreen]'));

  assert.ok(builtDocument('2010/03/20/first-post/index.html').querySelector('main article'));
  assert.ok(builtDocument('tags/devrel/index.html').querySelector('main'));
  const feed = new JSDOM(fs.readFileSync(path.join(dist, 'feed.xml'), 'utf8'), {
    contentType: 'text/xml',
  }).window.document;
  assert.ok(feed.querySelector('feed entry updated'));
  assert.ok(!Number.isNaN(Date.parse(feed.querySelector('feed > updated').textContent)));
  const highlighted = builtDocument('2015/04/29/rust-compiler-first-contribution/index.html');
  assert.ok(highlighted.querySelector('pre code .highlight-line .token'));
  for (const [file, paragraphs, codeBlocks] of [
    ['post/53149110199/sass-in-5-minutes/index.html', 51, 18],
    ['post/57373805814/accessors-vs-dirty-checking-in-javascript-frameworks/index.html', 56, 4],
  ]) {
    const article = builtDocument(file).querySelector('main article');
    assert.equal(article.querySelectorAll('p').length, paragraphs);
    assert.equal(article.querySelectorAll('pre').length, codeBlocks);
  }
  const search = JSON.parse(fs.readFileSync(path.join(dist, 'search/search.json'), 'utf8'));
  assert.ok(search.some(item => item.url === '/2015/10/06/haxe-for-javascripters/'));
  for (const file of [
    'admin/index.html', 'admin/config.yml', 'admin/templates.js', 'admin/util.js',
    'presentations/haxe-for-javascripters/index.html',
    'presentations/haxe-for-javascripters/content.md',
    '3rd-party/revealjs/css/reveal.css',
    '3rd-party/revealjs/css/theme/black.css',
    '3rd-party/revealjs/lib/css/zenburn.css',
    '3rd-party/revealjs/js/reveal.js',
    '3rd-party/revealjs/plugin/markdown/marked.js',
    '3rd-party/revealjs/plugin/markdown/markdown.js',
    '3rd-party/revealjs/plugin/highlight/highlight.js',
    '3rd-party/revealjs/plugin/zoom-js/zoom.js',
    '3rd-party/revealjs/plugin/notes/notes.js',
    '3rd-party/revealjs/plugin/notes/notes.html',
    '3rd-party/oas-revealjs/dist/reveal.js',
    'fonts/lora-v13-latin-700.woff2',
    'service-worker.js',
  ]) {
    assert.ok(fs.statSync(path.join(dist, file)).size > 0, `${file} is missing or empty`);
  }
});

test('generated CMS preview bundle executes and renders Markdown', () => {
  const context = vm.createContext({ console });
  vm.runInContext(fs.readFileSync(path.join(dist, 'admin/util.js'), 'utf8'), context);
  assert.equal(context.previewUtil.markdownFilter('**bold**').trim(), '<p><strong>bold</strong></p>');
  assert.equal(context.previewUtil.w3DateFilter(new Date('2020-01-02T03:04:05Z')),
    '2020-01-02T03:04:05.000Z');
  assert.equal(context.previewUtil.helpers.getNextHeadingLevel(2), 3);
});
