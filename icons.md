# Icon System Documentation

This document describes how icons are set up and used in this project.

## Overview

The project uses a hybrid icon system combining:

- **Phosphor Icons** (primary icon library)
- **Custom SVG Icons** (brand and special purpose icons)
- **Flag Icons** (country flags)

## Icon Component

The main `Icon` component is located at `components/design-system/Icon.tsx` and provides a unified interface for all icon types.

### Why Manual Imports?

Icons are imported individually rather than using a barrel import because the Phosphor library is not tree-shakable. This approach significantly reduces bundle size by only including icons that are actually used in the application.

```typescript
// Individual imports to reduce bundle size
import Archive from 'phosphor-react-native/src/icons/Archive';
import ArrowDownLeft from 'phosphor-react-native/src/icons/ArrowDownLeft';
// ... etc
```

## Icon Types

### Type Definitions

```typescript
type IconName = keyof typeof availableIcons;

type IconProps = {
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  hitSlop?: number;
  analyticsId?: AnalyticsId;
} & PhosphorIconProps;
```

## Usage

### Basic Usage

```tsx
import { Icon } from '@/components/design-system';

// Simple icon
<Icon name="Plus" size={24} color="#000" />

// Icon with press handler
<Icon
  name="Trash"
  size={20}
  onPress={() => handleDelete()}
  hitSlop={10}
  analyticsId="DELETE_BUTTON"
/>

// Icon with weight (Phosphor feature)
<Icon name="Check" weight="bold" size={16} />
```

### Icon Weights

Phosphor icons support different weights:

- `thin`
- `light`
- `regular` (default)
- `bold`
- `fill`

```tsx
<Icon name="Heart" weight="fill" color="red" />
```

## Available Icons

### Phosphor Icons (90+ icons)

The project includes a curated set of Phosphor icons. Common categories include:

**Navigation & UI**

- `ArrowLeft`, `ArrowRight`, `ArrowUpRight`, `ArrowDownLeft`
- `CaretUp`, `CaretDown`, `CaretLeft`, `CaretRight`
- `Check`, `CheckCircle`, `CheckFat`
- `X`, `XCircle`
- `Plus`, `PlusCircle`, `Minus`, `MinusCircle`
- `DotsThree`, `DotsThreeCircle`

**Finance & Money**

- `Bank`, `Wallet`, `CreditCard`, `Cardholder`
- `Coin`, `Coins`, `Money`, `HandCoins`, `PiggyBank`
- `CurrencyDollar`, `CurrencyCircleDollar`, `CurrencyBtc`
- `CurrencyEur`, `CurrencyGbp`, `CurrencyJpy`, `CurrencyRub`
- `Receipt`, `Calculator`

**Data & Analytics**

- `ChartBar`, `ChartLineUp`, `ChartPieSlice`
- `TrendUp`

**Actions & Tools**

- `PencilSimple`, `Trash`, `Archive`
- `GearSix`, `MagnifyingGlass`
- `DownloadSimple`, `Repeat`
- `Eye`, `EyeClosed`

**Organization**

- `Folder`, `FolderPlus`
- `Calendar`, `ClipboardText`
- `List`

**Communication**

- `Envelope`, `ChatTeardropDots`
- `BellRinging`

**Business & Work**

- `Briefcase`, `Buildings`, `House`
- `IdentificationCard`

**Misc**

- `Lightning`, `Star`, `Gift`, `PuzzlePiece`
- `LockKey`, `ShieldCheck`
- `Translate`, `Keyboard`, `Microphone`
- `PaintBrush`, `Bug`, `Code`, `CodeSimple`
- `Info`, `Question`, `Play`, `Stop`
- `FileSvg`, `UserCircle`

### Custom Icons (7 icons)

Located in `components/svg/custom-icons/`:

- `BrokenLock` - Security/lock related UI
- `Facebook` - Facebook brand icon
- `Google` - Google brand icon
- `InfoEgg` - Custom info icon with egg character
- `Instagram` - Instagram brand icon
- `Threads` - Threads brand icon
- `Tiktok` - TikTok brand icon

### Flag Icons (28 countries)

Located in `components/svg/flags/`:

- `USA`, `Canada`, `Mexico`
- `UK`, `EU`, `Norway`, `Sweden`, `Denmark`, `Poland`, `Czech`, `Switzerland`, `Turkey`, `Russia`
- `China`, `Japan`, `Korea`, `HongKong`, `India`, `Indonesia`, `Malaysia`, `Singapore`, `Thailand`, `Vietnam`, `Phillipines`
- `Australia`, `NZ`
- `Nigeria`

## Adding New Icons

### Adding a Phosphor Icon

1. Import the icon at the top of `components/design-system/Icon.tsx`:

```typescript
import NewIcon from 'phosphor-react-native/src/icons/NewIcon';
```

2. Add it to the `availableIcons` object:

```typescript
const availableIcons = {
  // ... existing icons
  NewIcon,
};
```

3. TypeScript will automatically update the `IconName` type.

### Adding a Custom SVG Icon

1. Create a new component in `components/svg/custom-icons/`:

```typescript
// components/svg/custom-icons/MyCustomIcon.tsx
import Svg, { Path, type SvgProps } from 'react-native-svg';

export function MyCustomIcon(props: SvgProps) {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
      <Path d="..." fill="currentColor" />
    </Svg>
  );
}
```

2. Import and add to `availableIcons` in `components/design-system/Icon.tsx`:

```typescript
import { MyCustomIcon } from '@/components/svg/custom-icons/MyCustomIcon';

const availableIcons = {
  // ... existing icons
  MyCustomIcon,
};
```

### Adding a Flag Icon

1. Create the flag component in `components/svg/flags/`:

```typescript
// components/svg/flags/CountryName.tsx
import { Svg, Path, G, Defs, ClipPath, Rect, type SvgProps } from 'react-native-svg';

export function CountryName(props: SvgProps) {
  return (
    <Svg width="40" height="40" viewBox="0 0 40 40" fill="none" {...props}>
      {/* SVG paths */}
    </Svg>
  );
}
```

2. Export from `components/svg/flags/index.ts`:

```typescript
export * from './CountryName';
```

3. Import and add to `availableIcons` in `components/design-system/Icon.tsx`:

```typescript
import { CountryName } from '@/components/svg/flags';

const availableIcons = {
  // ... existing icons
  CountryName,
};
```

## Implementation Details

### Wrapper Component

The Icon component automatically wraps icons in either `TouchableOpacity` (if `onPress` is provided) or `Animated.View` (if not), allowing for both static and interactive icons with a single API.

```typescript
const WrapperComponent = onPress ? TouchableOpacity : Animated.View;
```

### Default Size

The default icon size is `s.lg` from the spacing system (`components/theme/Spaces.ts`).

### Analytics Integration

Icons support analytics tracking via the `analyticsId` prop, which defaults to `'CORE_DESIGN_SYSTEM'` if not specified.

## Common Patterns

### Icon Button

```tsx
<Icon
  name="Trash"
  size={20}
  color={colors.error}
  onPress={handleDelete}
  hitSlop={10}
  analyticsId="DELETE_ITEM"
/>
```

### Icon with Conditional Display

```tsx
{
  isVisible && <Icon name="Eye" size={16} />;
}
{
  !isVisible && <Icon name="EyeClosed" size={16} />;
}
```

### Icon in List Item

```tsx
<View style={styles.listItem}>
  <Icon name="Check" size={20} color={colors.success} />
  <Text>Completed</Text>
</View>
```

### Animated Icon

Since the Icon component uses `Animated.View` internally, you can apply animated styles:

```tsx
<Icon name="ArrowRight" style={animatedStyle} size={24} />
```

## Best Practices

1. **Use semantic names**: Choose icon names that clearly represent their purpose
2. **Consistent sizing**: Use the spacing system (`s.sm`, `s.md`, `s.lg`, etc.) for consistent sizing
3. **Color from theme**: Always use colors from the theme system for consistency
4. **Hit slop for touch targets**: Add `hitSlop` for small interactive icons to improve accessibility
5. **Analytics tracking**: Provide meaningful `analyticsId` values for user interaction tracking
6. **Tree-shaking**: Only add icons to `availableIcons` that are actually used in the app

## Using Raw SVG Files (Without TypeScript Components)

If you want to use `.svg` files directly without converting them to TypeScript components, you can use `react-native-svg-transformer`.

### Setup SVG Transformer

1. Install the transformer:

```bash
# npm
npm install --save-dev react-native-svg-transformer

# yarn
yarn add -D react-native-svg-transformer

# pnpm
pnpm add -D react-native-svg-transformer

# bun
bun add -d react-native-svg-transformer
```

2. Update `metro.config.js`:

```javascript
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

const config = getSentryExpoConfig(__dirname);

// SVG transformer configuration
const { transformer, resolver } = config;

config.transformer = {
  ...transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

config.resolver = {
  ...resolver,
  assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...resolver.sourceExts, 'svg'],
};

// Existing blockList configuration
const existingBlockList = config.resolver?.blockList;
const cliToolsBlockList = /cli-tools[/\\].*$/;

if (existingBlockList && existingBlockList.source) {
  config.resolver.blockList = new RegExp(
    `(${existingBlockList.source}|${cliToolsBlockList.source})`
  );
} else {
  config.resolver.blockList = cliToolsBlockList;
}

module.exports = config;
```

3. Add type declarations in `types/svg.d.ts`:

```typescript
declare module '*.svg' {
  import type { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}
```

4. Restart your development server after making these changes.

### Using SVG Files

Once configured, you can import `.svg` files directly:

```typescript
// Place your .svg files in assets/icons/
import MyIcon from '@/assets/icons/my-icon.svg';

// Use directly in your components
<MyIcon width={24} height={24} fill="#000" />

// Or add to the Icon component's availableIcons
import MyIcon from '@/assets/icons/my-icon.svg';

const availableIcons = {
  // ... existing icons
  MyIcon,
};
```

### Benefits of SVG Transformer

- Import SVGs like regular React components
- Full support for all SVG props (color, size, fill, stroke, etc.)
- Type safety with TypeScript
- Optimizes SVGs at build time
- No need to manually convert SVGs to JSX
- Works seamlessly with the existing Icon system

### Alternative: Static SVG Assets

For static SVG files that don't need dynamic props, you can use `expo-image`:

```typescript
import { Image } from 'expo-image';

<Image
  source={require('@/assets/icons/my-icon.svg')}
  style={{ width: 24, height: 24 }}
  contentFit="contain"
/>
```

Note: This approach doesn't allow changing colors or other SVG properties dynamically.

## Dependencies

- `phosphor-react-native` - Primary icon library
- `react-native-svg` - SVG rendering for custom icons
- `react-native-reanimated` - Animation support
- `react-native-svg-transformer` (optional) - Import raw SVG files as components
