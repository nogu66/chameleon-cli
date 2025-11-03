import React from 'react';
import { Box, Text } from 'ink';
import type { Mode } from '../types/index.js';
import { colors, icons } from '../utils/colors.js';

interface StatusBarProps {
  mode: Mode;
  model: string;
  isProcessing?: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({ mode, model, isProcessing = false }) => {
  const getModeColor = (m: Mode) => {
    switch (m) {
      case 'auto':
        return 'yellow';
      case 'plan':
        return 'blue';
      default:
        return 'green';
    }
  };

  const getModeLabel = (m: Mode) => {
    switch (m) {
      case 'auto':
        return 'AUTO';
      case 'plan':
        return 'PLAN';
      default:
        return 'DEFAULT';
    }
  };

  return (
    <Box
      borderStyle="round"
      borderColor="cyan"
      paddingX={1}
      justifyContent="space-between"
    >
      <Box>
        <Text color="cyan" bold>
          {icons.logo} Chameleon Code
        </Text>
        <Text dimColor> v0.1.0</Text>
      </Box>
      <Box>
        <Text>
          <Text color={getModeColor(mode)} bold>
            [{getModeLabel(mode)}]
          </Text>
          <Text dimColor> | </Text>
          <Text color="magenta">Model:</Text>
          <Text> {model}</Text>
          {isProcessing && (
            <>
              <Text dimColor> | </Text>
              <Text color="yellow">{icons.loading} Processing...</Text>
            </>
          )}
        </Text>
      </Box>
    </Box>
  );
};
