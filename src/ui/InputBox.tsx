import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';

interface InputBoxProps {
  onSubmit: (input: string) => void;
  history: string[];
  isDisabled?: boolean;
}

export const InputBox: React.FC<InputBoxProps> = ({ onSubmit, history, isDisabled = false }) => {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);

  useInput((character, key) => {
    if (isDisabled) return;

    if (key.return) {
      if (input.trim()) {
        onSubmit(input.trim());
        setInput('');
        setHistoryIndex(-1);
      }
      return;
    }

    if (key.backspace || key.delete) {
      setInput(prev => prev.slice(0, -1));
      return;
    }

    if (key.upArrow) {
      if (history.length > 0) {
        const newIndex = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
      return;
    }

    if (key.downArrow) {
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
      return;
    }

    if (!key.ctrl && !key.meta && character) {
      setInput(prev => prev + character);
    }
  });

  return (
    <Box flexDirection="column" borderStyle="round" borderColor="gray" paddingX={1}>
      <Box>
        <Text color="cyan" bold>
          {'>'}
        </Text>
        <Text> {input}</Text>
        {!isDisabled && <Text color="gray">_</Text>}
      </Box>
      <Box justifyContent="space-between">
        <Text dimColor>[Ctrl+C] Exit</Text>
        <Text dimColor>[↑↓] History</Text>
        <Text dimColor>[Enter] Send</Text>
      </Box>
    </Box>
  );
};
