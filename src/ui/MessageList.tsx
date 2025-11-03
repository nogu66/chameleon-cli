import React from 'react';
import { Box, Text } from 'ink';
import type { Message } from '../types/index.js';
import { icons } from '../utils/colors.js';

interface MessageListProps {
  messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  if (messages.length === 0) {
    return (
      <Box paddingY={1}>
        <Text dimColor>No messages yet. Type something to start chatting...</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column">
      {messages.map((message, index) => (
        <Box key={message.id} flexDirection="column" marginBottom={index < messages.length - 1 ? 1 : 0}>
          <Box>
            <Text bold color={message.role === 'user' ? 'cyan' : 'green'}>
              {message.role === 'user' ? icons.user : icons.assistant}{' '}
              {message.role === 'user' ? 'You' : 'Claude'}:
            </Text>
          </Box>
          <Box paddingLeft={2} paddingTop={0}>
            <Text>{message.content}</Text>
          </Box>
        </Box>
      ))}
    </Box>
  );
};
