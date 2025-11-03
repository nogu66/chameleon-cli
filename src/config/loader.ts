import fs from 'fs';
import path from 'path';
import os from 'os';
import type { ChameleonConfig } from '../types/index.js';

const DEFAULT_CONFIG: ChameleonConfig = {
  model: 'claude-sonnet-4-20250514',
  mode: 'default',
  theme: 'default',
  autoApprove: false,
};

export function loadConfig(): ChameleonConfig {
  const configPaths = [
    path.join(process.cwd(), '.chameleonrc'),
    path.join(process.cwd(), '.chameleonrc.json'),
    path.join(os.homedir(), '.chameleonrc'),
    path.join(os.homedir(), '.chameleonrc.json'),
  ];

  for (const configPath of configPaths) {
    if (fs.existsSync(configPath)) {
      try {
        const content = fs.readFileSync(configPath, 'utf-8');
        const config = JSON.parse(content);
        return { ...DEFAULT_CONFIG, ...config };
      } catch (error) {
        console.error(`Error loading config from ${configPath}:`, error);
      }
    }
  }

  // Load API key from environment variable
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (apiKey) {
    return { ...DEFAULT_CONFIG, apiKey };
  }

  return DEFAULT_CONFIG;
}

export function getApiKey(): string {
  const config = loadConfig();

  if (config.apiKey) {
    return config.apiKey;
  }

  // .env file is loaded in cli.tsx, so process.env should have ANTHROPIC_API_KEY if set
  const envApiKey = process.env.ANTHROPIC_API_KEY;
  if (envApiKey) {
    return envApiKey;
  }

  const configPaths = [
    path.join(process.cwd(), '.chameleonrc'),
    path.join(process.cwd(), '.chameleonrc.json'),
    path.join(os.homedir(), '.chameleonrc'),
    path.join(os.homedir(), '.chameleonrc.json'),
  ];

  const examplePath = path.join(process.cwd(), '.chameleonrc.example');
  const hasExample = fs.existsSync(examplePath);

  const errorMessage = [
    'API key not found.',
    '',
    'Please set the API key using one of the following methods:',
    '',
    '1. Environment variable or .env file:',
    '   export ANTHROPIC_API_KEY="your-api-key"',
    '   or create .env file with: ANTHROPIC_API_KEY=your-api-key',
    '',
    '2. Create a configuration file:',
    ...configPaths.map(p => `   ${p}`),
    '',
    'Example configuration file content:',
    '   {',
    '     "apiKey": "your-anthropic-api-key-here",',
    '     "model": "claude-sonnet-4-20250514",',
    '     "mode": "default"',
    '   }',
    ...(hasExample
      ? ['', `   You can copy from: ${examplePath}`]
      : []),
  ].join('\n');

  throw new Error(errorMessage);
}
