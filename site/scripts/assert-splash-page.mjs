#!/usr/bin/env node
/**
 * Built splash homepage must render the Astro page sections — not an empty
 * collection stub or the 404 body.
 * Run after `astro:build` (wired into npm run validate).
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'docs-site', 'index.html');

if (!fs.existsSync(htmlPath)) {
	console.error('assert-splash-page: missing docs-site/index.html (run astro:build first)');
	process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

const required = ['splash-page', 'splash-hero', 'splash-hero__headline', 'splash__code', 'splash__prose', 'splash-code-tabs', 'role="tablist"', '/getting-started/', 'Typed config, including secrets', 'The password is not in the file', 'console.log(postgres.password)', 'db-password', '[awsSecret]', 'Out-of-the-box TypeScript support', 'Easy to use, and stable', 'Flexible and powerful', 'Dynamic loading', 'getConfig', 'awsSecret', 'No dependencies', 'https://github.com/logfoxai/brek', '<title>brek — typed config for Node</title>', 'property="og:image" content="https://brek.logfox.ai/og.png"', 'name="twitter:image" content="https://brek.logfox.ai/og.png"'];
for (const needle of required) {
	if (!html.includes(needle)) {
		console.error(`assert-splash-page: index.html missing expected content: ${needle}`);
		process.exit(1);
	}
}

const forbidden = [
	'not-found-page',
	'not-found-hero',
	'Page not found',
];
for (const needle of forbidden) {
	if (html.includes(needle)) {
		console.error(`assert-splash-page: index.html must not include 404 marker: ${needle}`);
		process.exit(1);
	}
}

const ogPng = path.join(root, 'docs-site', 'og.png');
if (!fs.existsSync(ogPng)) {
	console.error('assert-splash-page: missing docs-site/og.png (copy publicDir assets/og.png)');
	process.exit(1);
}

console.log('assert-splash-page: ok');
