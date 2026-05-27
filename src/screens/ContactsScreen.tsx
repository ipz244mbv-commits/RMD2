import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { SectionList, StyleSheet, Text, View, Pressable } from 'react-native';

import { contactsSections } from '../data/mockData';
import { colors } from '../theme';

export function ContactsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())} style={styles.menuButton}>
          <Ionicons name="menu-outline" size={22} color={colors.text} />
        </Pressable>
        <View>
          <Text style={styles.title}>Контакти</Text>
          <Text style={styles.subtitle}>Групований список із SectionList та заголовками секцій.</Text>
        </View>
      </View>

      <SectionList
        sections={contactsSections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.contactCard}>
            <View style={styles.avatar}>
              <Ionicons name="person-outline" size={20} color={colors.background} />
            </View>
            <View style={styles.contactBody}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactRole}>{item.role}</Text>
              <Text style={styles.contactValue}>{item.phone}</Text>
              <Text style={styles.contactValue}>{item.email}</Text>
            </View>
          </View>
        )}
        renderSectionHeader={({ section }) => <Text style={styles.sectionHeader}>{section.title}</Text>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 20,
    maxWidth: 260,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    color: colors.accentSoft,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 16,
    marginBottom: 12,
  },
  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  contactBody: {
    flex: 1,
    gap: 4,
  },
  contactName: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  contactRole: {
    color: colors.accentSoft,
    marginBottom: 6,
  },
  contactValue: {
    color: colors.muted,
    lineHeight: 18,
  },
  separator: {
    height: 12,
  },
});