import {defineConfig} from 'astro/config';
import ossDocs from '@logfox/oss-docs';

export default defineConfig(
    ossDocs({
        name: 'brek',
        site: 'https://brek.logfox.ai',
        repo: 'logfoxai/brek',
        description:
            'Structured config for Node. JSON committed with the code, a generated type, and secrets such as AWS Secrets Manager. A missing key fails the build instead of production.',
        ogImageAlt: 'brek — structured config for Node',
        search: {
            lead: 'Search config, loaders, the CLI, and more.',
            suggestions: ['config', 'loaders', 'merge', 'lambda', 'cli'],
        },
        sidebar: [
            {
                label: 'Introduction',
                items: [
                    {label: 'Getting started', slug: 'getting-started'},
                    {label: 'Configuration rules', slug: 'configuration-rules'},
                    {label: 'Merge strategy', slug: 'merge-strategy'},
                ],
            },
            {
                label: 'Configuration',
                items: [
                    {label: 'CLI and env overrides', slug: 'cli-env-overrides'},
                    {label: 'Environment variables', slug: 'environment-variables'},
                    {label: 'Loaders', slug: 'loaders'},
                ],
            },
            {
                label: 'Reference',
                items: [
                    {label: 'API', slug: 'api'},
                    {label: 'CLI', slug: 'cli'},
                    {label: 'AWS Lambda', slug: 'lambda'},
                    {label: 'Debugging', slug: 'debugging'},
                    {label: 'Known issues', slug: 'known-issues'},
                ],
            },
            {
                label: 'Project',
                items: [
                    {label: 'Best practices', slug: 'best-practices'},
                    {label: 'Related projects', slug: 'related'},
                    {label: 'Development', slug: 'development'},
                ],
            },
        ],
    }),
);
