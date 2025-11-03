export type MessageRole = 'user' | 'assistant' | 'system';

export type MessageType = 'text' | 'tool_use' | 'tool_result';

export interface Message {
  id: string;
  role: MessageRole;
  type: MessageType;
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface ToolUse {
  id: string;
  tool: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  input?: Record<string, any>;
  output?: any;
  error?: string;
}

export type Mode = 'default' | 'auto' | 'plan';

export interface ChameleonConfig {
  apiKey?: string;
  model?: string;
  mode?: Mode;
  theme?: string;
  autoApprove?: boolean;
}

export interface AppState {
  messages: Message[];
  toolUses: ToolUse[];
  mode: Mode;
  isProcessing: boolean;
  history: string[];
}
