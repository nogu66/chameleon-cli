import React from 'react';
import { render } from 'ink';
import { App } from '../ui/App.js';
import { ChameleonAgent } from '../agent/client.js';
import { getApiKey, loadConfig } from '../config/loader.js';
import type { Mode } from '../types/index.js';

export interface ChatOptions {
  mode?: Mode;
  model?: string;
}

export async function chatCommand(options: ChatOptions = {}) {
  try {
    const apiKey = getApiKey();
    const config = loadConfig();

    const agent = new ChameleonAgent({
      apiKey,
      model: options.model || config.model,
    });

    const { waitUntilExit } = render(
      <App
        initialMode={options.mode || config.mode || 'default'}
        onMessage={async (message, callbacks) => {
          try {
            let accumulatedContent = '';
            
            for await (const event of agent.chat(message)) {
              if (event.type === 'message') {
                accumulatedContent = event.data.fullMessage || accumulatedContent + event.data.content;
                if (callbacks.updateMessage) {
                  callbacks.updateMessage(accumulatedContent, event.data.isPartial);
                }
              } else if (event.type === 'tool_use') {
                if (callbacks.addToolUse && event.data.toolUse) {
                  callbacks.addToolUse(event.data.toolUse);
                }
              } else if (event.type === 'tool_progress') {
                if (callbacks.addToolUse && event.data.toolUse) {
                  callbacks.addToolUse(event.data.toolUse);
                }
              } else if (event.type === 'done') {
                if (callbacks.updateMessage) {
                  callbacks.updateMessage(event.data.content, false);
                }
                if (callbacks.completeProcessing) {
                  callbacks.completeProcessing();
                }
              } else if (event.type === 'error') {
                console.error('Error:', event.data.error);
                if (callbacks.completeProcessing) {
                  callbacks.completeProcessing();
                }
              }
            }
          } catch (error) {
            console.error('Error processing message:', error);
            if (callbacks.completeProcessing) {
              callbacks.completeProcessing();
            }
          }
        }}
      />
    );

    await waitUntilExit();
  } catch (error) {
    console.error('Error starting chat:', error);
    process.exit(1);
  }
}
