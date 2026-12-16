// Assemble the agent reference from the same Markdown developers read on the site.
const {existsSync, readFileSync, writeFileSync} = require('node:fs');
const path = require('node:path');
const {url, baseUrl} = require('../docusaurus.config.js');

const root = path.resolve(__dirname, '..');
const site = new URL(baseUrl, url);
const pages = [
  {route: 'docs/reference/overview'},
  {route: 'docs/reference/zksys', before: '## Inspect issuance and gas credit'},
  {route: 'docs/architecture/post-quantum', from: '## How to read the security numbers {#security-levels}', before: '## Checkpoints and recovery'},
  {route: 'docs/architecture/native-proofs'},
  {route: 'docs/architecture/core', from: '## Proof of work and finality', before: '## Choosing the right record for a transaction'},
  {route: 'docs/architecture/zksys', from: '## Wallets and post-quantum account authorization'},
  {route: 'docs/architecture/modular-alignment', from: '## The economic feedback loop'},
  {route: 'docs/reference/nevm'},
  {route: 'docs/dev-resources/documentation/javascript-sdk-ref/syscoinjs'},
  {route: 'docs/intro/nutshell', before: '## Where the other pieces fit'},
  {route: 'docs/intro/status'},
];

function renderPage({route, from, before}) {
  const source = readFileSync(path.join(root, route + '.mdx'), 'utf8');
  const [, frontMatter, body] = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const [, title] = frontMatter.match(/^title: (.+)$/m);
  const page = new URL(route, site);
  // Keep the explanation and examples, omit diagram source in the text guide.
  const lines = body.replace(/^```mermaid\r?\n[\s\S]*?^```\s*$/gm, '').trim().split(/\r?\n/);
  const start = from ? lines.indexOf(from) : 0;
  const end = before ? lines.indexOf(before) : lines.length;
  if (start < 0 || end <= start) throw new Error('Invalid export boundaries in ' + route);
  let inCodeBlock = false;
  const markdown = lines.slice(start, end).map((line) => {
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      return line;
    }
    if (inCodeBlock) return line;
    if (['<ChainLockVerificationFigure />', '<PaliPaymentChecks />'].includes(line.trim())) return '';
    const markdownLine = line
      .replace(/^(#{1,5} .+?) \{#[^}]+\}$/, '$1')
      .replace(/^(#{1,5}) /, '#$1 ');
    return markdownLine.replace(/\]\(((?:\.\.?\/|pathname:\/\/\/|#)[^)\s]*)\)/g, (_, target) => {
      // Docusaurus uses pathname:// for standalone files outside its router.
      const standalone = target.startsWith('pathname://');
      const destination = new URL(standalone ? target.slice('pathname://'.length) : target, page);
      const pathname = destination.pathname.slice(site.pathname.length);
      if (standalone) {
        if (!existsSync(path.join(root, 'static', pathname))) throw new Error('Missing file: ' + target);
      } else if (pathname.startsWith('static/')) {
        destination.pathname = site.pathname + pathname.slice('static/'.length);
      } else if (pathname.startsWith('docs/') && pathname.endsWith('.mdx')) {
        destination.pathname = destination.pathname.slice(0, -'.mdx'.length);
      } else if (!target.startsWith('#')) {
        throw new Error('Unsupported relative link in ' + route + ': ' + target);
      }
      return '](' + destination.href + ')';
    });
  }).join('\n');

  return '## ' + title + '\n\n[Canonical page](' + page.href + ')\n\n' + markdown.trimEnd();
}

const output = [
  '# Syscoin developer and agent reference',
  '> RPC endpoints, native proof checks, ChainLock finality, zkSYS rewards and network status for developers and agents.',
  [
    `Check [deployment status](${new URL('docs/intro/status', site)}) before interpreting a receipt.`,
    `[Direct zkSYS settlement](${new URL('docs/architecture/zksys#follow-an-application-transaction', site)}) records the application result on NEVM.`,
    `Check [native spend authorization](${new URL('docs/architecture/post-quantum#native-spending', site)}), the batch verifier and [ChainLock coverage](${new URL('docs/architecture/core#proof-of-work-and-finality', site)}) separately.`,
  ].join(' '),
  ...pages.map(renderPage),
].join('\n\n') + '\n';
writeFileSync(path.join(root, 'static/llms.txt'), output);
