import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable } from 'react-native';

import { ContactsScreen } from '../screens/ContactsScreen';
import { DetailsScreen } from '../screens/DetailsScreen';
import { MainScreen } from '../screens/MainScreen';
import type { NewsStackParamList, RootDrawerParamList } from '../types/navigation';
import { colors } from '../theme';
import { DrawerContent } from './DrawerContent';

const Drawer = createDrawerNavigator<RootDrawerParamList>();
const Stack = createNativeStackNavigator<NewsStackParamList>();

type DrawerToggleProps = {
  navigation: {
    getParent: () => {
      dispatch: (action: ReturnType<typeof DrawerActions.toggleDrawer>) => void;
    } | undefined;
  };
};

function DrawerToggleButton({ navigation }: DrawerToggleProps) {
  return (
    <Pressable
      onPress={() => navigation.getParent()?.dispatch(DrawerActions.toggleDrawer())}
      style={({ pressed }) => [
        {
          marginLeft: 4,
          padding: 6,
          borderRadius: 999,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Ionicons name="menu-outline" color={colors.text} size={24} />
    </Pressable>
  );
}

function NewsStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0f172a',
        },
        headerTintColor: '#f8fafc',
        headerTitleStyle: {
          fontWeight: '700',
        },
        contentStyle: {
          backgroundColor: '#0b1220',
        },
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainScreen}
        options={({ navigation }) => ({
          title: 'Новини',
          headerLeft: () => <DrawerToggleButton navigation={navigation} />,
        })}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ navigation }) => ({
          title: 'Деталі новини',
          headerBackTitleVisible: false,
          headerLeft: () => <DrawerToggleButton navigation={navigation} />,
        })}
      />
    </Stack.Navigator>
  );
}

export function AppNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: 300,
          backgroundColor: '#0f172a',
        },
      }}
    >
      <Drawer.Screen name="NewsStack" component={NewsStackNavigator} />
      <Drawer.Screen name="Contacts" component={ContactsScreen} />
    </Drawer.Navigator>
  );
}