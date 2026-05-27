import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { createNewsBatch, initialNews, totalNewsCount } from '../data/mockData';
import type { NewsItem, NewsStackParamList } from '../types/navigation';
import { colors } from '../theme';

type Navigation = NativeStackNavigationProp<NewsStackParamList>;

const PAGE_SIZE = 10;

export function MainScreen() {
  const navigation = useNavigation<Navigation>();
  const [items, setItems] = useState<NewsItem[]>(initialNews);
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const canLoadMore = items.length < totalNewsCount;

  const openDetails = useCallback(
    (item: NewsItem) => {
      navigation.navigate('Details', { item });
    },
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      setItems(initialNews);
      setPage(1);
      setRefreshing(false);
    }, 1200);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (!canLoadMore || loadingMore) {
      return;
    }

    setLoadingMore(true);

    setTimeout(() => {
      const nextBatch = createNewsBatch(page * PAGE_SIZE, PAGE_SIZE);
      setItems((currentItems) => [...currentItems, ...nextBatch]);
      setPage((currentPage) => currentPage + 1);
      setLoadingMore(false);
    }, 1100);
  }, [canLoadMore, loadingMore, page]);

  const header = useMemo(
    () => (
      <View style={styles.headerCard}>
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.headerTitle}>Лабораторна робота № 2</Text>
            <Text style={styles.headerSubtitle}>
              Drawer + Stack, FlatList з віртуалізацією та секційний список контактів.
            </Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="flash-outline" color={colors.background} size={18} />
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>{items.length}</Text>
            <Text style={styles.statLabel}>Публікацій</Text>
          </View>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>Pull</Text>
            <Text style={styles.statLabel}>to refresh</Text>
          </View>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>Lazy</Text>
            <Text style={styles.statLabel}>loading</Text>
          </View>
        </View>
      </View>
    ),
    [items.length],
  );

  const footer = useMemo(() => {
    if (loadingMore) {
      return (
        <View style={styles.footerState}>
          <ActivityIndicator color={colors.accent} />
          <Text style={styles.footerText}>Підвантажуємо нові новини...</Text>
        </View>
      );
    }

    if (!canLoadMore) {
      return (
        <View style={styles.footerState}>
          <Ionicons name="checkmark-done-outline" color={colors.success} size={20} />
          <Text style={styles.footerText}>Усі тестові новини вже завантажено.</Text>
        </View>
      );
    }

    return <View style={styles.footerSpacer} />;
  }, [canLoadMore, loadingMore]);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => openDetails(item)}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.cardBody}>
              <View style={styles.metaRow}>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.source}>{item.source}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>{item.description}</Text>
              <View style={styles.cardBottomRow}>
                <Text style={styles.publishedAt}>{item.publishedAt}</Text>
                <Text style={styles.readMore}>Відкрити</Text>
              </View>
            </View>
          </Pressable>
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.accent} />}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.45}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        initialNumToRender={5}
        maxToRenderPerBatch={6}
        windowSize={7}
        removeClippedSubviews
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  headerCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: colors.muted,
    lineHeight: 20,
    maxWidth: 280,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    flexWrap: 'wrap',
  },
  statChip: {
    flexGrow: 1,
    minWidth: 84,
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 16,
  },
  statLabel: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  card: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 180,
  },
  cardBody: {
    padding: 16,
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  category: {
    color: colors.accentSoft,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  source: {
    color: colors.muted,
    fontSize: 12,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  cardText: {
    color: colors.muted,
    lineHeight: 20,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  publishedAt: {
    color: colors.muted,
    fontSize: 12,
  },
  readMore: {
    color: colors.accent,
    fontWeight: '700',
  },
  separator: {
    height: 14,
  },
  footerState: {
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  footerText: {
    color: colors.muted,
    textAlign: 'center',
  },
  footerSpacer: {
    height: 14,
  },
});