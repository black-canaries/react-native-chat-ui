import { useState, useCallback } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import {
  useTheme,
  CardContainer,
  InfoCardComponent,
  AlertCard,
  QuoteCard,
  FormCardComponent,
  SelectCard,
  RatingCard,
  TableCardComponent,
  ListCardComponent,
  ChartCardComponent,
  ProgressCard,
  QuickReplyGroup,
  CardActionButton,
  ActionButtonGroup,
} from 'react-native-chat-ui';
import {
  mockInfoCard,
  mockFormCard,
  mockTableCard,
  mockChartCard,
  mockProgressCard,
  mockQuickReplies,
} from '@/utils/mockData';

export default function CardsDemoScreen() {
  const { theme } = useTheme();
  const [rating, setRating] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleAction = useCallback((action: any) => {
    Alert.alert('Action Triggered', JSON.stringify(action, null, 2));
  }, []);

  const handleFormSubmit = useCallback((values: Record<string, any>) => {
    Alert.alert('Form Submitted', JSON.stringify(values, null, 2));
  }, []);

  const handleQuickReply = useCallback((reply: { text: string; value: string }) => {
    Alert.alert('Quick Reply Selected', reply.text);
  }, []);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Info Cards Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Info Cards
        </Text>

        <InfoCardComponent
          title={mockInfoCard.title}
          description={mockInfoCard.description}
          icon={mockInfoCard.icon}
          metadata={mockInfoCard.metadata}
          actions={mockInfoCard.actions}
          onAction={handleAction}
        />

        <AlertCard
          title="Update Available"
          message="A new version of the app is available. Update now to get the latest features!"
          variant="info"
          actions={[
            { label: 'Update Now', action: { type: 'custom', payload: 'update', label: 'Update' }, variant: 'primary' },
            { label: 'Later', action: { type: 'dismiss', label: 'Dismiss' }, variant: 'secondary' },
          ]}
          onAction={handleAction}
          onDismiss={() => Alert.alert('Dismissed')}
        />

        <AlertCard
          title="Warning"
          message="Your subscription expires in 3 days."
          variant="warning"
          onDismiss={() => Alert.alert('Dismissed')}
        />

        <AlertCard
          title="Error"
          message="Failed to process payment. Please try again."
          variant="error"
        />

        <AlertCard
          title="Success"
          message="Your changes have been saved successfully!"
          variant="success"
        />

        <QuoteCard
          quote="The best way to predict the future is to invent it."
          attribution="Alan Kay"
          source="Computer scientist"
        />
      </View>

      {/* Action Components Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Action Components
        </Text>

        <CardContainer variant="default">
          <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
            Button Variants
          </Text>
          <ActionButtonGroup
            actions={[
              { label: 'Primary', action: { type: 'custom', payload: 'primary', label: 'Primary' }, variant: 'primary' },
              { label: 'Secondary', action: { type: 'custom', payload: 'secondary', label: 'Secondary' }, variant: 'secondary' },
              { label: 'Outline', action: { type: 'custom', payload: 'outline', label: 'Outline' }, variant: 'outline' },
              { label: 'Danger', action: { type: 'custom', payload: 'danger', label: 'Danger' }, variant: 'danger' },
            ]}
            layout="grid"
            onAction={handleAction}
          />
        </CardContainer>

        <CardContainer variant="default">
          <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
            Quick Replies
          </Text>
          <QuickReplyGroup
            replies={mockQuickReplies}
            onSelect={handleQuickReply}
          />
        </CardContainer>
      </View>

      {/* Form Cards Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Form Cards
        </Text>

        <FormCardComponent
          title={mockFormCard.title}
          fields={mockFormCard.fields}
          submitLabel={mockFormCard.submitLabel}
          cancelLabel={mockFormCard.cancelLabel}
          onSubmit={handleFormSubmit}
          onCancel={() => Alert.alert('Form Cancelled')}
        />

        <SelectCard
          title="Choose your interests"
          options={[
            { id: 'tech', label: 'Technology', description: 'AI, coding, gadgets' },
            { id: 'sports', label: 'Sports', description: 'Football, basketball, tennis' },
            { id: 'music', label: 'Music', description: 'Pop, rock, classical' },
            { id: 'travel', label: 'Travel', description: 'Adventure, culture, food' },
          ]}
          multiSelect
          onSelect={(selected) => {
            setSelectedOptions(Array.isArray(selected) ? selected : [selected]);
            Alert.alert('Selected', JSON.stringify(selected));
          }}
        />

        <RatingCard
          title="Rate your experience"
          maxRating={5}
          currentRating={rating}
          onRate={(newRating) => {
            setRating(newRating);
            Alert.alert('Rating', `You rated ${newRating} stars`);
          }}
        />
      </View>

      {/* Data Display Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Data Display Cards
        </Text>

        <TableCardComponent
          title={mockTableCard.title}
          headers={mockTableCard.headers}
          rows={mockTableCard.rows}
          sortable={mockTableCard.sortable}
          onSort={(col, dir) => Alert.alert('Sort', `Column ${col}, Direction: ${dir}`)}
        />

        <ListCardComponent
          title="Recent Activity"
          items={[
            { title: 'New message', subtitle: 'From John Doe', icon: '💬', trailing: '2m ago' },
            { title: 'Payment received', subtitle: '$50.00', icon: '💰', trailing: '1h ago' },
            { title: 'Meeting scheduled', subtitle: 'Team sync', icon: '📅', trailing: 'Tomorrow' },
            { title: 'Task completed', subtitle: 'Project Alpha', icon: '✅', trailing: 'Yesterday' },
          ]}
          ordered={false}
        />

        <ChartCardComponent
          title={mockChartCard.title}
          type="bar"
          data={mockChartCard.data}
          height={200}
        />

        <ChartCardComponent
          title="Monthly Trends"
          type="line"
          data={{
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{ label: 'Revenue', data: [65, 72, 86, 81, 95, 110] }],
          }}
          height={200}
        />

        <ChartCardComponent
          title="Category Distribution"
          type="pie"
          data={{
            labels: ['Food', 'Transport', 'Entertainment', 'Shopping'],
            datasets: [{ label: 'Spending', data: [35, 25, 20, 20] }],
          }}
          height={200}
        />

        <ProgressCard
          title={mockProgressCard.title}
          progress={mockProgressCard.progress}
          description={mockProgressCard.description}
          steps={mockProgressCard.steps}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
});
