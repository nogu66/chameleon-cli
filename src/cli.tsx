#!/usr/bin/env node

import { config } from 'dotenv';
import { Command } from 'commander';
import { chatCommand } from './commands/chat.js';
import type { Mode } from './types/index.js';

// Load .env file if it exists
config();

const program = new Command();

program
  .name('chameleon')
  .description('🦎 Chameleon Code - Claude Code clone with beautiful UI')
  .version('0.1.0');

program
  .command('chat')
  .description('Start interactive chat with Claude')
  .option('-m, --mode <mode>', 'Set mode (default, auto, plan)', 'default')
  .option('--model <model>', 'Override the Claude model to use')
  .action(async (options) => {
    const mode = options.mode as Mode;
    await chatCommand({ mode, model: options.model });
  });

program
  .command('init')
  .description('Initialize Chameleon Code configuration')
  .action(() => {
    console.log('🦎 Initializing Chameleon Code...');
    console.log('This feature is coming soon!');
  });

program
  .command('config')
  .description('Manage Chameleon Code configuration')
  .action(() => {
    console.log('🦎 Configuration management');
    console.log('This feature is coming soon!');
  });

// Default command - run chat
program.action(async () => {
  await chatCommand({});
});

program.parse();
