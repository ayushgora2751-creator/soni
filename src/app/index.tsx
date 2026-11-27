import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { RomanticLoadingScreen } from '../components/common/RomanticLoadingScreen';
import { useAuth } from '../features/auth/providers/AuthProvider';
import { useCouple } from '../features/couples/providers/CoupleProvider';

export default function EntryIndex() {
  const { user, isLoading } = useAuth();
  const { isConnected } = useCouple();
  const router = useRouter();
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  const handleFinish = () => {
    if (user) {
      if (isConnected) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/couple-connect');
      }
    } else {
      router.replace('/(auth)/welcome');
    }
  };

  useEffect(() => {
    if (minTimeElapsed && !isLoading) {
      handleFinish();
    }
  }, [minTimeElapsed, isLoading, user, isConnected]);

  return (
    <RomanticLoadingScreen
      minDurationMs={2600}
      onFinish={() => {
        setMinTimeElapsed(true);
        handleFinish();
      }}
    />
  );
}
