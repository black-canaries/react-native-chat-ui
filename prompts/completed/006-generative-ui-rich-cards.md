<objective>
Build the generative UI system with rich card components for `react-native-chat-ui`.

This is the final prompt (6 of 6). It depends on all previous prompts and completes the feature set.
</objective>

<context>
This prompt creates the generative UI system that allows AI agents to render rich, interactive content:
- Standard set of rich card components (info, actions, forms, tables, charts)
- Card rendering system that maps AI output to components
- Interactive card actions
- Integration with tool results for dynamic content

The generative UI is what makes AI responses actionable and engaging.

Read @CLAUDE.md for project conventions.
Examine @src/types/generative-ui.ts for card type definitions.
Examine @src/ai/tools/ for tool execution components.
</context>

<requirements>
<card_system>
Create the card rendering system in src/components/cards/:

1. **CardRenderer** (CardRenderer.tsx):
   - Main component that renders any card type
   - Props:
     ```typescript
     interface CardRendererProps {
       card: RichCard;
       onAction?: (action: CardAction) => void;
       customRenderers?: Record<string, ComponentType<any>>;
     }
     ```
   - Uses discriminated union to select correct card component
   - Supports custom card types via customRenderers prop

2. **CardContainer** (CardContainer.tsx):
   - Wrapper for all card types
   - Props: children, variant ('default' | 'elevated' | 'outlined')
   - Consistent padding, border radius, shadow
   - Theme-aware styling
</card_system>

<info_cards>
Create information display cards:

1. **InfoCard** (InfoCard.tsx):
   - General information display
   - Props:
     ```typescript
     interface InfoCardProps {
       title: string;
       description?: string;
       icon?: string;
       image?: string;
       metadata?: Array<{ label: string; value: string }>;
       actions?: ActionButton[];
     }
     ```
   - Clean layout with optional icon/image
   - Metadata as key-value pairs
   - Action buttons at bottom

2. **AlertCard** (AlertCard.tsx):
   - Alert/notification card
   - Props: title, message, variant ('info' | 'warning' | 'error' | 'success'), actions
   - Colored border/icon based on variant
   - Dismissible option

3. **QuoteCard** (QuoteCard.tsx):
   - Blockquote-style card for citations
   - Props: quote, attribution, source
   - Distinctive quote styling
</info_cards>

<action_components>
Create interactive action components:

1. **ActionButton** (ActionButton.tsx):
   - Button within cards
   - Props:
     ```typescript
     interface ActionButtonProps {
       label: string;
       action: CardAction;
       variant?: 'primary' | 'secondary' | 'outline' | 'destructive';
       icon?: string;
       disabled?: boolean;
       loading?: boolean;
     }
     ```
   - Visual variants for different actions
   - Loading state for async actions

2. **ActionButtonGroup** (ActionButtonGroup.tsx):
   - Group of action buttons
   - Props: actions, layout ('horizontal' | 'vertical' | 'grid')
   - Proper spacing and layout

3. **QuickReply** (QuickReply.tsx):
   - Suggested reply chip
   - Props: text, onPress
   - Chip-style button

4. **QuickReplyGroup** (QuickReplyGroup.tsx):
   - Horizontal scrolling quick replies
   - Props: replies, onSelect
   - Appears below messages
</action_components>

<form_cards>
Create form input cards:

1. **FormCard** (FormCard.tsx):
   - Form within a card
   - Props:
     ```typescript
     interface FormCardProps {
       title?: string;
       fields: FormField[];
       submitLabel?: string;
       onSubmit: (values: Record<string, any>) => void;
       cancelLabel?: string;
       onCancel?: () => void;
     }

     interface FormField {
       name: string;
       label: string;
       type: 'text' | 'number' | 'email' | 'select' | 'checkbox' | 'date';
       placeholder?: string;
       required?: boolean;
       options?: Array<{ label: string; value: string }>; // for select
       defaultValue?: any;
     }
     ```
   - Renders appropriate input for each field type
   - Basic validation
   - Submit and cancel buttons

2. **SelectCard** (SelectCard.tsx):
   - Single or multi-select options
   - Props:
     ```typescript
     interface SelectCardProps {
       title: string;
       options: Array<{ id: string; label: string; description?: string }>;
       multiSelect?: boolean;
       onSelect: (selected: string | string[]) => void;
     }
     ```
   - Radio or checkbox style selection
   - Descriptive option cards

3. **RatingCard** (RatingCard.tsx):
   - Star rating or numeric scale
   - Props: title, maxRating, onRate, currentRating
   - Animated star selection
</form_cards>

<data_display_cards>
Create data visualization cards:

1. **TableCard** (TableCard.tsx):
   - Tabular data display
   - Props:
     ```typescript
     interface TableCardProps {
       title?: string;
       headers: string[];
       rows: string[][];
       sortable?: boolean;
       onSort?: (columnIndex: number, direction: 'asc' | 'desc') => void;
       maxRows?: number;  // Show "View all" if exceeded
     }
     ```
   - Horizontal scroll for wide tables
   - Optional sorting
   - Expandable for many rows

2. **ListCard** (ListCard.tsx):
   - Formatted list display
   - Props:
     ```typescript
     interface ListCardProps {
       title?: string;
       items: Array<{
         title: string;
         subtitle?: string;
         icon?: string;
         trailing?: string | ReactNode;
         onPress?: () => void;
       }>;
       ordered?: boolean;
     }
     ```
   - Ordered or unordered
   - Rich list items with icons

3. **ChartCard** (ChartCard.tsx):
   - Simple chart visualization
   - Props:
     ```typescript
     interface ChartCardProps {
       title?: string;
       type: 'bar' | 'line' | 'pie';
       data: ChartData;
       height?: number;
     }
     ```
   - Use react-native-chart-kit or victory-native
   - Responsive sizing
   - Theme-aware colors

4. **ProgressCard** (ProgressCard.tsx):
   - Progress indicator card
   - Props: title, progress (0-100), description, steps (for multi-step)
   - Animated progress bar
   - Step indicators for multi-step processes
</data_display_cards>

<card_integration>
Create integration components:

1. **GenerativeUIRenderer** (GenerativeUIRenderer.tsx):
   - Renders generative UI content from AI
   - Props:
     ```typescript
     interface GenerativeUIRendererProps {
       content: GenerativeUIContent;
       onAction: (action: CardAction) => void;
     }

     interface GenerativeUIContent {
       cards?: RichCard[];
       quickReplies?: QuickReply[];
       markdown?: string;  // Mixed content support
     }
     ```
   - Handles mixed markdown + cards content
   - Action delegation to parent

2. **AIMessageWithCards** (AIMessageWithCards.tsx):
   - AI message that includes generative UI
   - Extends AIMessage component
   - Props: message, cards, onCardAction
   - Renders message content + cards below
</card_integration>
</requirements>

<implementation>
<file_structure>
```
src/components/cards/
├── index.ts
├── CardRenderer.tsx
├── CardContainer.tsx
├── info/
│   ├── index.ts
│   ├── InfoCard.tsx
│   ├── AlertCard.tsx
│   └── QuoteCard.tsx
├── actions/
│   ├── index.ts
│   ├── ActionButton.tsx
│   ├── ActionButtonGroup.tsx
│   ├── QuickReply.tsx
│   └── QuickReplyGroup.tsx
├── forms/
│   ├── index.ts
│   ├── FormCard.tsx
│   ├── SelectCard.tsx
│   └── RatingCard.tsx
├── data/
│   ├── index.ts
│   ├── TableCard.tsx
│   ├── ListCard.tsx
│   ├── ChartCard.tsx
│   └── ProgressCard.tsx
└── integration/
    ├── index.ts
    ├── GenerativeUIRenderer.tsx
    └── AIMessageWithCards.tsx
```
</file_structure>

<card_action_handling>
```typescript
interface CardAction {
  type: 'navigate' | 'submit' | 'select' | 'dismiss' | 'custom';
  payload?: any;
  label: string;
}
```

- Actions bubble up through onAction prop
- Parent component handles action execution
- Provides flexibility for different use cases
</card_action_handling>

<extensibility>
- CardRenderer accepts customRenderers for custom card types
- All cards accept className/style for customization
- Card types are extendable via TypeScript module augmentation
</extensibility>

<animations>
Use Reanimated for:
- Card entrance animations
- Button press feedback
- Progress bar animations
- Chart animations
- Quick reply scroll
</animations>

<accessibility>
- Cards are navigable with screen readers
- Form inputs have proper labels
- Actions announce their purpose
- Charts have text alternatives
- Progress is announced to assistive tech
</accessibility>
</implementation>

<output>
Create all card and generative UI files:
- `./src/components/cards/CardRenderer.tsx`
- `./src/components/cards/CardContainer.tsx`
- `./src/components/cards/info/*.tsx` - Info card components
- `./src/components/cards/actions/*.tsx` - Action components
- `./src/components/cards/forms/*.tsx` - Form card components
- `./src/components/cards/data/*.tsx` - Data display cards
- `./src/components/cards/integration/*.tsx` - Integration components
- All index.ts files for exports
- Update main `./src/index.ts` with all exports
- Update README.md with generative UI documentation
</output>

<verification>
Before completing:
- [ ] TypeScript compiles without errors
- [ ] CardRenderer renders all card types correctly
- [ ] InfoCard displays all content types
- [ ] ActionButton handles all variants and states
- [ ] FormCard validates and submits correctly
- [ ] TableCard handles sorting and scrolling
- [ ] ChartCard renders all chart types
- [ ] GenerativeUIRenderer handles mixed content
- [ ] All cards are theme-aware
- [ ] All cards are accessible
</verification>

<success_criteria>
- Complete set of rich card components
- CardRenderer maps types to components correctly
- Actions propagate correctly through the system
- Forms validate and submit properly
- Data cards handle various data sizes
- Charts render with proper theming
- All components are accessible
- Extensibility points are documented
- README updated with generative UI guide
- Package is ready for npm publish
</success_criteria>

<final_package_checklist>
After this prompt completes, the full package should have:
- [ ] All types exported from src/types/
- [ ] Theme system with light/dark themes
- [ ] All base UI components
- [ ] Message components with markdown
- [ ] ChatContainer and input components
- [ ] AI integration with streaming
- [ ] Tool execution UI
- [ ] Convex integration hooks
- [ ] Generative UI card system
- [ ] Comprehensive README
- [ ] Clean npm package configuration
- [ ] Ready for `npm publish`
</final_package_checklist>
