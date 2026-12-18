import { Tabs } from 'expo-router';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#003796' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#003796',
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="activites" options={{ title: 'Activités' }} />
      <Tabs.Screen name="infos" options={{ title: 'Infos' }} />
    </Tabs>
  );
}