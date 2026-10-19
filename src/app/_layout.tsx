import { Session } from '@supabase/supabase-js';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { supabase } from '@/supabase';

SplashScreen.preventAutoHideAsync();

// Øverste navigation: en Stack. Fanerne (Home/Explore) ligger i (tabs),
// og home, map og detail skubbes ovenpå med en tilbage-knap.
// Er brugeren ikke logget ind, vises kun login-skærmen.
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [session, setSession] = useState<Session | null>(null);

  // Hent den gemte session og lyt efter login/logud
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="home" options={{ title: 'Home' }} />
          <Stack.Screen name="map" options={{ title: 'Kort' }} />
          <Stack.Screen name="detail/[id]" options={{ title: 'Detail' }} />
        </Stack.Protected>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="login" options={{ title: 'Log ind' }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
