/**
 * Mock data for testing chat UI components
 */

import type {
  Message,
  TextMessage,
  AIMessage,
  ImageMessage,
  SystemMessage,
  User,
  Conversation,
  ToolCall,
} from 'react-native-chat-ui';

// Mock Users
export const currentUser: User = {
  id: 'user-1',
  name: 'John Doe',
  avatar: 'https://i.pravatar.cc/150?u=john',
  role: 'user',
};

export const aiAssistant: User = {
  id: 'ai-1',
  name: 'Claude',
  avatar: 'https://i.pravatar.cc/150?u=claude',
  role: 'assistant',
};

export const otherUser: User = {
  id: 'user-2',
  name: 'Jane Smith',
  avatar: 'https://i.pravatar.cc/150?u=jane',
  role: 'user',
};

// Helper to create timestamps
const minutesAgo = (mins: number) => new Date(Date.now() - mins * 60 * 1000);

// Mock Text Messages
export const mockTextMessages: TextMessage[] = [
  {
    id: 'msg-1',
    type: 'text',
    content: 'Hey! How are you doing?',
    timestamp: minutesAgo(30),
    sender: { type: 'user', user: otherUser },
    status: 'read',
  },
  {
    id: 'msg-2',
    type: 'text',
    content: "I'm doing great, thanks for asking! Just working on some code.",
    timestamp: minutesAgo(28),
    sender: { type: 'user', user: currentUser },
    status: 'read',
  },
  {
    id: 'msg-3',
    type: 'text',
    content: 'Nice! What are you building?',
    timestamp: minutesAgo(25),
    sender: { type: 'user', user: otherUser },
    status: 'read',
  },
  {
    id: 'msg-4',
    type: 'text',
    content: 'A React Native chat UI library with AI support. It has markdown rendering, streaming messages, and generative UI cards!',
    timestamp: minutesAgo(23),
    sender: { type: 'user', user: currentUser },
    status: 'delivered',
  },
];

// Mock AI Messages
export const mockAIMessages: AIMessage[] = [
  {
    id: 'ai-msg-1',
    type: 'ai',
    content: `# Hello! I'm Claude

I'm an AI assistant created by Anthropic. I can help you with:

- **Coding questions** - Debug, explain, or write code
- **Analysis** - Break down complex topics
- **Writing** - Draft, edit, or improve text
- **Math** - Solve problems step by step

Here's a quick code example:

\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));
\`\`\`

What would you like help with today?`,
    timestamp: minutesAgo(15),
    sender: { type: 'ai', provider: 'anthropic', model: 'claude-3-sonnet' },
    status: 'delivered',
    streamState: 'complete',
  },
  {
    id: 'ai-msg-2',
    type: 'ai',
    content: "I can help you with that! Let me search for the information...",
    timestamp: minutesAgo(5),
    sender: { type: 'ai', provider: 'anthropic', model: 'claude-3-sonnet' },
    status: 'delivered',
    streamState: 'complete',
    toolCalls: [
      {
        id: 'tool-1',
        name: 'web_search',
        arguments: { query: 'React Native chat UI libraries' },
        status: 'completed',
      },
    ],
  },
];

// Mock Image Messages
export const mockImageMessages: ImageMessage[] = [
  {
    id: 'img-msg-1',
    type: 'image',
    content: 'Check out this screenshot!',
    timestamp: minutesAgo(20),
    sender: { type: 'user', user: currentUser },
    status: 'delivered',
    imageUrl: 'https://picsum.photos/400/300',
    thumbnailUrl: 'https://picsum.photos/100/75',
  },
];

// Mock System Messages
export const mockSystemMessages: SystemMessage[] = [
  {
    id: 'sys-msg-1',
    type: 'system',
    content: 'Jane joined the conversation',
    timestamp: minutesAgo(35),
    sender: { type: 'system' },
    status: 'delivered',
    systemType: 'user_joined',
  },
  {
    id: 'sys-msg-2',
    type: 'system',
    content: 'Conversation created',
    timestamp: minutesAgo(40),
    sender: { type: 'system' },
    status: 'delivered',
    systemType: 'conversation_created',
  },
];

// Combined messages for basic chat demo
export const mockBasicChatMessages: Message[] = [
  mockSystemMessages[1],
  mockSystemMessages[0],
  ...mockTextMessages,
  mockImageMessages[0],
];

// Combined messages for AI chat demo
export const mockAIChatMessages: Message[] = [
  {
    id: 'user-q-1',
    type: 'text',
    content: 'Hi Claude! Can you introduce yourself?',
    timestamp: minutesAgo(16),
    sender: { type: 'user', user: currentUser },
    status: 'read',
  } as TextMessage,
  mockAIMessages[0],
  {
    id: 'user-q-2',
    type: 'text',
    content: 'Can you help me find some good React Native chat UI libraries?',
    timestamp: minutesAgo(6),
    sender: { type: 'user', user: currentUser },
    status: 'read',
  } as TextMessage,
  mockAIMessages[1],
];

// Mock Tool Calls
export const mockToolCalls: ToolCall[] = [
  {
    id: 'tool-call-1',
    name: 'web_search',
    arguments: { query: 'best restaurants nearby' },
    status: 'completed',
  },
  {
    id: 'tool-call-2',
    name: 'get_weather',
    arguments: { location: 'San Francisco, CA' },
    status: 'running',
  },
  {
    id: 'tool-call-3',
    name: 'calculate',
    arguments: { expression: '42 * 3.14159' },
    status: 'pending',
  },
];

// Mock Conversation
export const mockConversation: Conversation = {
  id: 'conv-1',
  participants: [currentUser, otherUser],
  messages: mockBasicChatMessages,
  metadata: {
    title: 'Chat with Jane',
    createdAt: minutesAgo(40),
    updatedAt: minutesAgo(5),
  },
  type: 'direct',
};

// Mock streaming content for demo
export const streamingDemoContent = `# Streaming Response Demo

This text is being **streamed** in real-time, simulating how AI responses appear character by character.

## Features

1. Smooth text appearance
2. Animated cursor
3. Markdown rendering
4. Code block support

\`\`\`javascript
const message = "Hello, World!";
console.log(message);
\`\`\`

> This is a blockquote that appears during streaming.

The streaming experience makes conversations feel more natural and engaging.`;

// Helper to simulate streaming
export function simulateStreaming(
  content: string,
  onChunk: (text: string) => void,
  onComplete: () => void,
  speed: number = 20
): () => void {
  let index = 0;
  let currentText = '';

  const interval = setInterval(() => {
    if (index < content.length) {
      // Add 1-3 characters at a time for more natural feel
      const chunkSize = Math.floor(Math.random() * 3) + 1;
      currentText += content.slice(index, index + chunkSize);
      index += chunkSize;
      onChunk(currentText);
    } else {
      clearInterval(interval);
      onComplete();
    }
  }, speed);

  // Return cleanup function
  return () => clearInterval(interval);
}

// Mock cards data
export const mockInfoCard = {
  type: 'info' as const,
  title: 'Order Confirmed',
  description: 'Your order #12345 has been confirmed and will be delivered within 3-5 business days.',
  icon: 'check-circle',
  metadata: [
    { label: 'Order ID', value: '#12345' },
    { label: 'Status', value: 'Processing' },
    { label: 'Estimated Delivery', value: 'Dec 5, 2024' },
  ],
  actions: [
    { label: 'Track Order', action: { type: 'navigate' as const, payload: '/track', label: 'Track' } },
    { label: 'View Details', action: { type: 'navigate' as const, payload: '/details', label: 'Details' } },
  ],
};

export const mockFormCard = {
  type: 'form' as const,
  title: 'Contact Information',
  fields: [
    { name: 'name', label: 'Full Name', type: 'text' as const, required: true, placeholder: 'John Doe' },
    { name: 'email', label: 'Email', type: 'email' as const, required: true, placeholder: 'john@example.com' },
    { name: 'phone', label: 'Phone', type: 'text' as const, placeholder: '(555) 123-4567' },
    {
      name: 'preference',
      label: 'Contact Preference',
      type: 'select' as const,
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Phone', value: 'phone' },
        { label: 'Both', value: 'both' },
      ]
    },
  ],
  submitLabel: 'Save',
  cancelLabel: 'Cancel',
};

export const mockTableCard = {
  type: 'table' as const,
  title: 'Recent Transactions',
  headers: ['Date', 'Description', 'Amount', 'Status'],
  rows: [
    ['Dec 1', 'Coffee Shop', '$4.50', 'Completed'],
    ['Nov 30', 'Grocery Store', '$67.23', 'Completed'],
    ['Nov 29', 'Gas Station', '$45.00', 'Completed'],
    ['Nov 28', 'Restaurant', '$32.50', 'Pending'],
    ['Nov 27', 'Online Store', '$129.99', 'Completed'],
  ],
  sortable: true,
};

export const mockChartCard = {
  type: 'chart' as const,
  title: 'Weekly Activity',
  chartType: 'bar' as const,
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Steps',
        data: [8500, 9200, 7800, 10500, 8900, 12000, 6500],
      },
    ],
  },
};

export const mockProgressCard = {
  type: 'progress' as const,
  title: 'Profile Completion',
  progress: 75,
  description: 'Complete your profile to unlock all features',
  steps: [
    { label: 'Basic Info', completed: true },
    { label: 'Profile Photo', completed: true },
    { label: 'Preferences', completed: true },
    { label: 'Verification', completed: false },
  ],
};

export const mockQuickReplies = [
  { text: 'Yes, please!', value: 'yes' },
  { text: 'No, thanks', value: 'no' },
  { text: 'Tell me more', value: 'more' },
  { text: 'Start over', value: 'restart' },
];
