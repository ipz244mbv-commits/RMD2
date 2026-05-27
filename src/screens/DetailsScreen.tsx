import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { NewsStackParamList } from '../types/navigation';
import { colors } from '../theme';

type Navigation = NativeStackNavigationProp<NewsStackParamList, 'Details'>;
type Route = NativeStackScreenProps<NewsStackParamList, 'Details'>['route'];

export function DetailsScreen() {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<Route>();
  const { item } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: item.title,
    });
  }, [item.title, navigation]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.card}>
        <View style={styles.metaRow}>
          <Text style={styles.category}>{item.category}</Text>
          <View style={styles.sourcePill}>
            <Ionicons name="time-outline" size={14} color={colors.text} />
            <Text style={styles.sourceText}>{item.publishedAt}</Text>
          </View>
        </View>

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.infoBlock}>
          <Text style={styles.infoLabel}>Джерело</Text>
          <Text style={styles.infoValue}>{item.source}</Text>
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.infoLabel}>Передача параметрів</Text>
          <Text style={styles.infoValue}>
            В екран деталізації передано весь об&apos;єкт новини через навігаційні параметри.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 28,
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 28,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  category: {
    color: colors.accentSoft,
    fontWeight: '700',
    textTransform: 'uppercase',
    fontSize: 12,
  },
  sourcePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  sourceText: {
    color: colors.text,
    fontSize: 12,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 24,
  },
  infoBlock: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 14,
    gap: 6,
  },
  infoLabel: {
    color: colors.accentSoft,
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: 0.8,
    fontWeight: '700',
  },
  infoValue: {
    color: colors.text,
    lineHeight: 20,
  },
});