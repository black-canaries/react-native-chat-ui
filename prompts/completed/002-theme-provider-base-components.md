<objective>
Build the theming system and foundational UI components for `react-native-chat-ui`.

This is prompt 2 of 6. It depends on the types and package setup from prompt 001.
</objective>

<context>
Building on the package structure from prompt 001, this prompt creates:
- A React context-based theme provider
- Base UI primitives (Box, Text, Pressable wrappers)
- Core utility components used throughout the library

The theming system must integrate with NativeWind while providing runtime theme switching.

Read @CLAUDE.md for project conventions.
Examine @src/types/index.ts to understand the type system.
</context>

<requirements>
<theme_system>
Create a comprehensive theming system:

1. **Theme Types** (src/theme/types.ts):
   ```typescript
   interface ChatTheme {
     colors: {
       primary: string;
       secondary: string;
       background: string;
       surface: string;
       text: string;
       textSecondary: string;
       border: string;
       error: string;
       success: string;
       // Message-specific
       userMessageBg: string;
       userMessageText: string;
       aiMessageBg: string;
       aiMessageText: string;
       systemMessageBg: string;
     };
     spacing: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
     borderRadius: Record<'sm' | 'md' | 'lg' | 'full', number>;
     typography: {
       fontFamily: string;
       sizes: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
       weights: Record<'regular' | 'medium' | 'semibold' | 'bold', string>;
     };
     // Animation
     animation: {
       duration: Record<'fast' | 'normal' | 'slow', number>;
     };
   }
   ```

2. **Default Themes** (src/theme/themes.ts):
   - `lightTheme` - Clean light mode theme
   - `darkTheme` - Dark mode theme
   - Both should be complete implementations of ChatTheme

3. **Theme Provider** (src/providers/ThemeProvider.tsx):
   - React context for theme
   - `useTheme()` hook returning current theme and setter
   - Support for custom themes
   - Automatic dark/light mode based on system preference
   - Theme persistence hook (optional localStorage/AsyncStorage)
</theme_system>

<base_components>
Create foundational components in src/components/base/:

1. **Box** (Box.tsx):
   - Styled View wrapper with theme-aware styling
   - Props: style, className (NativeWind), padding, margin shortcuts
   - Reanimated-compatible for animations

2. **Text** (Text.tsx):
   - Styled Text wrapper
   - Props: variant ('body' | 'caption' | 'heading'), weight, color, size
   - Theme-aware default styles

3. **Pressable** (Pressable.tsx):
   - Enhanced Pressable with:
     - Haptic feedback option
     - Press animation (scale/opacity)
     - Loading state
     - Disabled state styling

4. **Avatar** (Avatar.tsx):
   - User/AI avatar component
   - Props: src, name (for fallback initials), size, variant ('circle' | 'rounded')
   - Loading and error states
   - Uses expo-image

5. **Icon** (Icon.tsx):
   - Icon wrapper component
   - Props: name, size, color
   - Use a popular icon library or SVG support

6. **Spinner** (Spinner.tsx):
   - Loading spinner with Reanimated
   - Props: size, color
   - Smooth rotation animation

7. **Badge** (Badge.tsx):
   - Small badge for counts/status
   - Props: count, variant ('dot' | 'count'), color
</base_components>

<utility_components>
Create utility components in src/components/utility/:

1. **SafeAreaWrapper** (SafeAreaWrapper.tsx):
   - Safe area handling for chat screens
   - Props: edges (top, bottom, etc.)

2. **KeyboardAwareView** (KeyboardAwareView.tsx):
   - Wrapper using react-native-keyboard-controller
   - Smooth keyboard avoidance for chat input
   - Props: behavior, keyboardVerticalOffset

3. **AnimatedContainer** (AnimatedContainer.tsx):
   - Reanimated layout animation wrapper
   - Props: entering, exiting animations
   - Default entering/exiting presets for messages
</utility_components>
</requirements>

<implementation>
<file_structure>
```
src/
├── theme/
│   ├── index.ts
│   ├── types.ts
│   ├── themes.ts
│   └── utils.ts
├── providers/
│   ├── index.ts
│   └── ThemeProvider.tsx
├── components/
│   ├── base/
│   │   ├── index.ts
│   │   ├── Box.tsx
│   │   ├── Text.tsx
│   │   ├── Pressable.tsx
│   │   ├── Avatar.tsx
│   │   ├── Icon.tsx
│   │   ├── Spinner.tsx
│   │   └── Badge.tsx
│   ├── utility/
│   │   ├── index.ts
│   │   ├── SafeAreaWrapper.tsx
│   │   ├── KeyboardAwareView.tsx
│   │   └── AnimatedContainer.tsx
│   └── index.ts
```
</file_structure>

<patterns>
- All components should be memoized with React.memo where appropriate
- Use forwardRef for components that need ref access
- Include displayName for debugging
- Props interfaces exported alongside components
- Use NativeWind className prop alongside style prop
- Implement proper TypeScript generics for flexible typing
</patterns>

<styling_approach>
- NativeWind for utility classes
- Theme context for dynamic values
- StyleSheet.create for static styles
- Combine: `className="flex-1" style={[styles.base, { color: theme.colors.text }]}`
</styling_approach>

<accessibility>
- Include accessibilityLabel on interactive elements
- Use accessibilityRole appropriately
- Support accessibilityHint where helpful
- Ensure touch targets are minimum 44x44
</accessibility>
</implementation>

<output>
Create all theme and component files:
- `./src/theme/types.ts`
- `./src/theme/themes.ts`
- `./src/theme/utils.ts`
- `./src/theme/index.ts`
- `./src/providers/ThemeProvider.tsx`
- `./src/providers/index.ts`
- `./src/components/base/*.tsx` - All base components
- `./src/components/utility/*.tsx` - All utility components
- `./src/components/index.ts` - Updated exports
- `./src/index.ts` - Updated main exports
</output>

<verification>
Before completing:
- [ ] TypeScript compiles without errors
- [ ] ThemeProvider can switch between light/dark themes
- [ ] useTheme hook returns theme and setTheme
- [ ] All base components render correctly
- [ ] Components accept both className and style props
- [ ] Accessibility props are properly typed and implemented
</verification>

<success_criteria>
- Theme system is fully typed and extensible
- Light and dark themes are complete
- All base components are implemented with proper props
- Components use theme values for styling
- NativeWind integration works alongside theme context
- Components are memoized appropriately
- Accessibility attributes are included
</success_criteria>
