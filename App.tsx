import { useEffect } from 'react';
import { useFonts, Alice_400Regular} from '@expo-google-fonts/alice';
import { Cinzel_400Regular } from '@expo-google-fonts/cinzel';
import Login from './src/pages/login';

export default function App() {
  const [fontsLoaded] = useFonts({
    "Alice-Regular": Alice_400Regular,
    "Cinzel-Regular": Cinzel_400Regular,
  });
  if (!fontsLoaded) return null;
  return <Login />;
}
