import React from 'react';
import { Box, Text } from 'ink';
import Spinner from 'ink-spinner';
import type { ToolUse } from '../types/index.js';
import { getToolIcon, getToolColor } from '../utils/colors.js';

interface ToolUseViewProps {
  toolUse: ToolUse;
}

export const ToolUseView: React.FC<ToolUseViewProps> = ({ toolUse }) => {
  const icon = getToolIcon(toolUse.tool);
  const color = getToolColor(toolUse.tool);

  const getStatusIcon = (status: ToolUse['status']) => {
    switch (status) {
      case 'running':
        return <Text color="yellow"><Spinner type="dots" /></Text>;
      case 'completed':
        return <Text color="green">✓</Text>;
      case 'error':
        return <Text color="red">✗</Text>;
      default:
        return <Text color="gray">○</Text>;
    }
  };

  return (
    <Box borderStyle="round" borderColor="cyan" paddingX={1} marginY={0}>
      <Box flexDirection="column" width="100%">
        <Box>
          {getStatusIcon(toolUse.status)}
          <Text> </Text>
          <Text>{icon}</Text>
          <Text> </Text>
          <Text bold>{color(toolUse.tool)}:</Text>
          <Text> {toolUse.description}</Text>
        </Box>
        {toolUse.status === 'running' && (
          <Box paddingLeft={2}>
            <Text color="yellow">Running...</Text>
          </Box>
        )}
        {toolUse.status === 'error' && toolUse.error && (
          <Box paddingLeft={2}>
            <Text color="red">Error: {toolUse.error}</Text>
          </Box>
        )}
        {toolUse.status === 'completed' && toolUse.output && (
          <Box paddingLeft={2}>
            <Text dimColor>Completed successfully</Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};
