<objective>
Set up the foundational package structure for `react-native-chat-ui` - a production-ready React Native chat component library.

This is the first prompt in a 6-part series. It establishes the npm package configuration, TypeScript setup, and core type definitions that all subsequent prompts will build upon.
</objective>

<context>
You are creating a standalone npm package called `react-native-chat-ui` that:
- Works in both Expo and bare React Native projects
- Uses NativeWind/Tailwind for styling
- Integrates with Convex for real-time state management
- Supports AI agent interactions with tool calling and generative UI
- Is model-agnostic (OpenAI, Anthropic as defaults)

Read @CLAUDE.md for project conventions before proceeding.
</context>

<requirements>
<package_structure>
Create the following directory structure:
```
react-native-chat-ui/
├── src/
│   ├── types/
│   │   ├── index.ts           # Re-exports all types
│   │   ├── message.ts         # Message-related types
│   │   ├── conversation.ts    # Conversation/thread types
│   │   ├── user.ts            # User/participant types
│   │   ├── ai.ts              # AI provider types
│   │   ├── tool.ts            # Tool execution types
│   │   └── generative-ui.ts   # Rich card/component types
│   ├── components/            # (empty, for next prompt)
│   ├── hooks/                 # (empty, for next prompt)
│   ├── providers/             # (empty, for next prompt)
│   ├── utils/                 # (empty, for next prompt)
│   └── index.ts               # Main entry point
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── tailwind.config.js
├── babel.config.js
├── metro.config.js
├── .npmignore
├── .gitignore
└── README.md
```
</package_structure>

<package_json_requirements>
- name: "react-native-chat-ui"
- Set up as ESM with CJS fallback
- Peer dependencies: react, react-native, nativewind, convex
- Dependencies: react-native-reanimated, react-native-keyboard-controller, @shopify/flash-list, expo-image, react-native-markdown-display
- Dev dependencies: typescript, vitest, @testing-library/react-native, prettier, eslint
- Scripts: build, test, lint, typecheck, prepublishOnly
- Exports field for proper module resolution
- Types field pointing to built declarations
</package_json_requirements>

<typescript_config>
- Standard strictness (not full strict mode)
- Module: ESNext, moduleResolution: bundler
- JSX: react-native
- Declaration output enabled
- Path aliases: @/* pointing to src/*
</typescript_config>

<core_types>
Define comprehensive TypeScript types for:

1. **Message Types** (message.ts):
   - `Message` - base message with id, content, timestamp, sender
   - `TextMessage` - plain text message
   - `ImageMessage` - message with image attachment
   - `AIMessage` - AI response with streaming state, tool calls
   - `SystemMessage` - system notifications
   - `MessageStatus` - 'sending' | 'sent' | 'delivered' | 'read' | 'failed'
   - `MessageSender` - user, ai, system discriminated union

2. **Conversation Types** (conversation.ts):
   - `Conversation` - id, participants, messages, metadata
   - `Thread` - conversation thread with parent reference
   - `ConversationMetadata` - title, createdAt, updatedAt, etc.

3. **User Types** (user.ts):
   - `User` - id, name, avatar, role
   - `Participant` - user in a conversation with typing state
   - `PresenceState` - online, offline, away

4. **AI Types** (ai.ts):
   - `AIProvider` - 'openai' | 'anthropic' | 'custom'
   - `AIConfig` - provider config with model, temperature, etc.
   - `StreamState` - idle, streaming, complete, error
   - `AIResponse` - content, usage, finish reason

5. **Tool Types** (tool.ts):
   - `Tool` - name, description, parameters schema
   - `ToolCall` - id, name, arguments, status
   - `ToolResult` - call id, result, error
   - `ToolExecutionState` - pending, running, completed, failed

6. **Generative UI Types** (generative-ui.ts):
   - `RichCard` - base card with type discriminator
   - `InfoCard` - title, description, icon, actions
   - `ActionButton` - label, action, variant
   - `FormCard` - fields, submit action
   - `TableCard` - headers, rows, sortable
   - `ChartCard` - type (bar, line, pie), data, options
   - `CardAction` - onClick handler type
</core_types>
</requirements>

<implementation>
1. Initialize the package structure using the Write tool
2. Create package.json with all required dependencies and proper exports
3. Set up TypeScript configuration for library development
4. Configure NativeWind/Tailwind for the package
5. Write all core type definitions with JSDoc comments
6. Create the main index.ts that re-exports types
7. Add comprehensive README with installation and basic usage

<patterns_to_follow>
- Use discriminated unions for message types (type: 'text' | 'image' | 'ai')
- Make types generic where appropriate (e.g., Message<TMetadata>)
- Export both types and type guards
- Use Zod for runtime validation schemas alongside TS types
- Prefer readonly arrays and objects where mutation isn't needed
</patterns_to_follow>

<avoid>
- Don't add implementation code yet - only types and config
- Don't over-engineer types for hypothetical use cases
- Don't add dependencies not listed in requirements
</avoid>
</implementation>

<output>
Create all files listed in the package structure with:
- `./package.json` - Complete npm package configuration
- `./tsconfig.json` - TypeScript config for development
- `./tsconfig.build.json` - TypeScript config for production builds
- `./tailwind.config.js` - NativeWind/Tailwind configuration
- `./babel.config.js` - Babel config for React Native
- `./src/types/*.ts` - All type definition files
- `./src/index.ts` - Main entry point
- `./README.md` - Package documentation
</output>

<verification>
Before completing, verify:
- [ ] Run `pnpm install` (or npm install) succeeds
- [ ] Run `pnpm typecheck` passes with no errors
- [ ] All type files export their types correctly
- [ ] Main index.ts re-exports all public types
- [ ] README contains installation instructions
</verification>

<success_criteria>
- Package initializes without errors
- TypeScript compilation succeeds
- All core types are defined and exported
- Types use proper discriminated unions and generics
- JSDoc comments explain each type's purpose
- README documents the type system
</success_criteria>
