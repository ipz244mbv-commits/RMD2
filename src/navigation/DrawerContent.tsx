import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

import { drawerProfile } from '../data/mockData';
import { colors } from '../theme';

type Props = DrawerContentComponentProps;

const avatarSource: ImageSourcePropType =
  drawerProfile.avatar === '/photos/avatar.jpg'
    ? require('../../photos/avatar.jpg')
    : { uri: drawerProfile.avatar };

export function DrawerContent(props: Props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <Image source={avatarSource} style={styles.avatar} />
        <Text style={styles.name}>{drawerProfile.fullName}</Text>
        <Text style={styles.group}>{drawerProfile.group}</Text>
      </View>

      <View style={styles.menuBlock}>
        <Text style={styles.sectionTitle}>Меню</Text>
        <DrawerItem
          label="Новини"
          onPress={() => props.navigation.navigate('NewsStack')}
          icon={({ color, size }) => <Ionicons name="newspaper-outline" color={color} size={size} />}
          labelStyle={styles.label}
          activeTintColor={colors.accent}
          inactiveTintColor={colors.text}
          style={styles.drawerItem}
        />
        <DrawerItem
          label="Контакти"
          onPress={() => props.navigation.navigate('Contacts')}
          icon={({ color, size }) => <Ionicons name="people-outline" color={color} size={size} />}
          labelStyle={styles.label}
          activeTintColor={colors.accent}
          inactiveTintColor={colors.text}
          style={styles.drawerItem}
        />
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 0,
  },
  profileCard: {
    margin: 16,
    padding: 18,
    borderRadius: 24,
    backgroundColor: colors.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    marginBottom: 12,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  group: {
    color: colors.accentSoft,
    marginTop: 4,
    fontSize: 14,
  },
  menuBlock: {
    marginTop: 8,
  },
  sectionTitle: {
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 12,
    marginHorizontal: 20,
    marginBottom: 4,
  },
  label: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  drawerItem: {
    borderRadius: 16,
    marginHorizontal: 12,
    marginVertical: 4,
  },
});