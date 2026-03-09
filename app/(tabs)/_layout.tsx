import { TabBar } from '@/components/TabBar';
import { useLanguage } from '@/context/LanguageContext';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  const { t } = useLanguage();

  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.home'),
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          title: t('tab.saved'),
        }}
      />
      <Tabs.Screen
        name="prayer"
        options={{
          title: t('tab.prayer'),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tab.settings'),
        }}
      />
    </Tabs>
  )
}
