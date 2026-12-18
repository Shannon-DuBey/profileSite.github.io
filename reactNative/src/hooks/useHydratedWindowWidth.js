import { useEffect, useState } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

export default function useHydratedWindowWidth() {
  const { width } = useWindowDimensions();
  const [hydrated, setHydrated] = useState(Platform.OS !== 'web');

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated ? width : 0;
}
