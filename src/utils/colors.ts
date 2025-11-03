import chalk from 'chalk';

export const colors = {
  // Brand colors
  brand: chalk.hex('#00D4AA'),
  brandDim: chalk.hex('#00A088'),

  // Status colors
  success: chalk.green,
  error: chalk.red,
  warning: chalk.yellow,
  info: chalk.cyan,

  // UI elements
  primary: chalk.white,
  secondary: chalk.gray,
  dim: chalk.dim,
  bold: chalk.bold,

  // Syntax highlighting
  keyword: chalk.magenta,
  string: chalk.green,
  number: chalk.yellow,
  comment: chalk.gray,

  // Tool colors
  toolRead: chalk.blue,
  toolWrite: chalk.green,
  toolBash: chalk.yellow,
  toolEdit: chalk.cyan,
};

export const icons = {
  logo: '🦎',
  user: '👤',
  assistant: '🤖',
  tool: '🔧',
  success: '✓',
  error: '✗',
  warning: '⚠',
  info: 'ℹ',
  loading: '⏳',

  // Tool specific
  read: '📖',
  write: '📝',
  bash: '🔧',
  edit: '✏️',
  search: '🔍',
};

export function getToolColor(tool: string): typeof chalk {
  const colorMap: Record<string, typeof chalk> = {
    'Read': colors.toolRead,
    'Write': colors.toolWrite,
    'Bash': colors.toolBash,
    'Edit': colors.toolEdit,
  };
  return colorMap[tool] || chalk.white;
}

export function getToolIcon(tool: string): string {
  const iconMap: Record<string, string> = {
    'Read': icons.read,
    'Write': icons.write,
    'Bash': icons.bash,
    'Edit': icons.edit,
  };
  return iconMap[tool] || icons.tool;
}
