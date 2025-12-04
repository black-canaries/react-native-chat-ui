/**
 * CardRenderer Component
 *
 * Main component that renders any card type based on discriminated union
 */

import React, { memo } from 'react';
import type { RichCard } from '../../types/generative-ui';
import { InfoCard } from './info/InfoCard';
import { FormCard } from './forms/FormCard';
import { TableCard } from './data/TableCard';
import { ListCard } from './data/ListCard';
import { ChartCard } from './data/ChartCard';

export interface CardRendererProps {
  card: RichCard;
  /** Custom renderers for specific card types or custom card types */
  customRenderers?: Partial<Record<string, (card: any) => React.ReactNode>>;
  className?: string;
}

/**
 * CardRenderer
 *
 * Renders the appropriate card component based on the card type.
 * Supports custom renderers via the customRenderers prop.
 *
 * @example
 * ```tsx
 * <CardRenderer
 *   card={myCard}
 *   customRenderers={{
 *     info: (card) => <CustomInfoCard card={card} />,
 *     myCustomType: (card) => <MyCustomCard card={card} />
 *   }}
 * />
 * ```
 */
export const CardRenderer = memo<CardRendererProps>(
  ({ card, customRenderers, className }) => {
    // Check for custom renderer first
    if (customRenderers?.[card.type]) {
      const CustomRenderer = customRenderers[card.type];
      return <>{CustomRenderer!(card)}</>;
    }

    // Use built-in renderers based on card type
    switch (card.type) {
      case 'info':
        return <InfoCard card={card} className={className} />;

      case 'form':
        return <FormCard card={card} className={className} />;

      case 'table':
        return <TableCard card={card} className={className} />;

      case 'list':
        return <ListCard card={card} className={className} />;

      case 'chart':
        return <ChartCard card={card} className={className} />;

      case 'gallery':
        // Gallery card is defined in types but not implemented yet
        // You can add GalleryCard component later
        return null;

      default:
        // Type-safe exhaustive check
        const exhaustiveCheck: never = card;
        console.warn('Unknown card type:', (exhaustiveCheck as any).type);
        return null;
    }
  }
);

CardRenderer.displayName = 'CardRenderer';
