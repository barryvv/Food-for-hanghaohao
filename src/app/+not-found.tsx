import { router, Stack } from 'expo-router';

import { StateView } from '@/components/state-view';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: '找不到页面' }} />
      <StateView title="这个页面不存在" actionLabel="回菜单" onAction={() => router.replace('/')} />
    </>
  );
}
