import { query, type SDKMessage, type Options } from '@anthropic-ai/claude-agent-sdk';
import type { Message, ToolUse } from '../types/index.js';

export interface AgentOptions {
  apiKey: string;
  model?: string;
}

export interface StreamEvent {
  type: 'message' | 'tool_use' | 'tool_progress' | 'error' | 'done';
  data: any;
}

export class ChameleonAgent {
  private apiKey: string;
  private model: string;
  private queryInstance: ReturnType<typeof query> | null = null;

  constructor(options: AgentOptions) {
    this.apiKey = options.apiKey;
    this.model = options.model || 'claude-sonnet-4-20250514';
  }

  async *chat(prompt: string): AsyncGenerator<StreamEvent> {
    try {
      const options: Options = {
        apiKey: this.apiKey,
        model: this.model,
      };

      this.queryInstance = query({
        prompt,
        options,
      });

      let currentAssistantMessage = '';
      const toolUsesMap = new Map<string, ToolUse>();

      for await (const message of this.queryInstance) {
        // Debug: log message type for troubleshooting
        // console.log('SDK Message type:', message.type);
        
        // Handle different message types
        if (message.type === 'assistant') {
          // Complete assistant message
          const content = message.message.content;
          if (Array.isArray(content)) {
            const textContent = content
              .filter((c: any) => c.type === 'text')
              .map((c: any) => c.text)
              .join('');
            if (textContent) {
              currentAssistantMessage = textContent;
              yield {
                type: 'message',
                data: {
                  content: textContent,
                  isPartial: false,
                  fullMessage: textContent,
                },
              };
            }
          }
        } else if (message.type === 'stream_event') {
          // Partial assistant message (streaming)
          const event = message.event;
          if (event.type === 'content_block_delta' && event.delta && event.delta.type === 'text_delta') {
            currentAssistantMessage += event.delta.text;
            yield {
              type: 'message',
              data: {
                content: event.delta.text,
                isPartial: true,
                fullMessage: currentAssistantMessage,
              },
            };
          } else if (event.type === 'content_block_start' && event.content_block && event.content_block.type === 'tool_use') {
            // Tool use start
            const toolUseId = event.content_block.id;
            const toolUse: ToolUse = {
              id: toolUseId,
              tool: event.content_block.name,
              description: `Using ${event.content_block.name}`,
              status: 'running',
              input: event.content_block.input,
            };
            toolUsesMap.set(toolUseId, toolUse);
            
            yield {
              type: 'tool_use',
              data: {
                toolUse,
              },
            };
          } else if (event.type === 'content_block_delta' && event.delta && event.delta.type === 'tool_use_delta') {
            // Tool use input delta (if any)
            // This is usually not needed, but can be useful for debugging
          } else if (event.type === 'message_delta') {
            // Message delta events (for stop reason, etc.)
            // Usually not needed for content display
          }
        } else if (message.type === 'tool_progress') {
          // Tool execution progress
          const toolUse = toolUsesMap.get(message.tool_use_id);
          if (toolUse) {
            toolUse.status = 'running';
            yield {
              type: 'tool_progress',
              data: {
                toolUse,
                elapsedTime: message.elapsed_time_seconds,
              },
            };
          }
        } else if (message.type === 'result') {
          // Tool execution result or final result
          if (message.subtype === 'success' || message.subtype === 'error_during_execution') {
            // Final result
            yield {
              type: 'done',
              data: {
                content: currentAssistantMessage,
                result: message.subtype === 'success' ? message.result : undefined,
                errors: message.subtype !== 'success' ? message.errors : undefined,
                usage: message.usage,
              },
            };
          }
        }
      }
    } catch (error) {
      console.error('Agent SDK error:', error);
      yield {
        type: 'error',
        data: {
          error: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    }
  }

  async stop() {
    if (this.queryInstance) {
      await this.queryInstance.interrupt();
    }
  }

  clearHistory() {
    // Agent SDK manages history internally
    this.queryInstance = null;
  }
}
