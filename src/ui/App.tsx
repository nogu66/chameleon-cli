import React, { useState, useCallback } from 'react';
import { Box, Text, useApp, useInput } from 'ink';
import { StatusBar } from './StatusBar.js';
import { MessageList } from './MessageList.js';
import { InputBox } from './InputBox.js';
import { ToolUseView } from './ToolUseView.js';
import type { Message, ToolUse, Mode, AppState } from '../types/index.js';

interface AppCallbacks {
  updateMessage?: (content: string, isPartial?: boolean) => void;
  addToolUse?: (toolUse: ToolUse) => void;
  completeProcessing?: () => void;
}

interface AppProps {
  initialMode?: Mode;
  onMessage?: (message: string, callbacks: AppCallbacks) => Promise<void>;
}

export const App: React.FC<AppProps> = ({ initialMode = 'default', onMessage }) => {
  const { exit } = useApp();
  const [state, setState] = useState<AppState>({
    messages: [],
    toolUses: [],
    mode: initialMode,
    isProcessing: false,
    history: [],
  });
  const [currentAssistantMessageId, setCurrentAssistantMessageId] = useState<string | null>(null);

  useInput((input, key) => {
    if (key.ctrl && input === 'c') {
      exit();
    }
  });

  const handleInput = async (input: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      type: 'text',
      content: input,
      timestamp: new Date(),
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
      history: [...prev.history, input],
      isProcessing: true,
    }));

    // Create assistant message placeholder
    const assistantMessageId = Date.now().toString();
    setCurrentAssistantMessageId(assistantMessageId);
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      type: 'text',
      content: '',
      timestamp: new Date(),
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, assistantMessage],
    }));

    if (onMessage) {
      await onMessage(input, {
        updateMessage: updateAssistantMessage,
        addToolUse,
        completeProcessing,
      });
    }
  };

  const updateAssistantMessage = useCallback((content: string, isPartial: boolean = false) => {
    if (!currentAssistantMessageId) return;

    setState(prev => ({
      ...prev,
      messages: prev.messages.map(msg =>
        msg.id === currentAssistantMessageId
          ? { ...msg, content, metadata: { ...msg.metadata, isPartial } }
          : msg
      ),
    }));
  }, [currentAssistantMessageId]);

  const addToolUse = useCallback((toolUse: ToolUse) => {
    setState(prev => {
      const existingIndex = prev.toolUses.findIndex(t => t.id === toolUse.id);
      if (existingIndex >= 0) {
        // Update existing tool use
        const updated = [...prev.toolUses];
        updated[existingIndex] = toolUse;
        return { ...prev, toolUses: updated };
      } else {
        // Add new tool use
        return { ...prev, toolUses: [...prev.toolUses, toolUse] };
      }
    });
  }, []);

  const completeProcessing = useCallback(() => {
    setState(prev => ({
      ...prev,
      isProcessing: false,
    }));
    setCurrentAssistantMessageId(null);
  }, []);


  return (
    <Box flexDirection="column" height="100%">
      <StatusBar
        mode={state.mode}
        model="Claude Sonnet 4.5"
        isProcessing={state.isProcessing}
      />
      <Box flexDirection="column" flexGrow={1} paddingX={1} paddingY={1}>
        <MessageList messages={state.messages} />
        {state.toolUses.length > 0 && (
          <Box marginTop={1}>
            {state.toolUses.slice(-3).map(toolUse => (
              <ToolUseView key={toolUse.id} toolUse={toolUse} />
            ))}
          </Box>
        )}
      </Box>
      <InputBox
        onSubmit={handleInput}
        history={state.history}
        isDisabled={state.isProcessing}
      />
    </Box>
  );
};
