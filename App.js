import { StatusBar } from 'expo-status-bar';
import MovieScreen from './src/screens/MovieScreen';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <MovieScreen />
    </>
  );
}
