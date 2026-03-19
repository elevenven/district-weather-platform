import { WeatherProvider } from './context/WeatherContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { isApiKeyConfigured } from './api';
import Home from './pages/Home';
import ApiKeySetup from './pages/ApiKeySetup';

function App() {
  if (!isApiKeyConfigured()) {
    return <ApiKeySetup />;
  }

  return (
    <WeatherProvider>
      <FavoritesProvider>
        <Home />
      </FavoritesProvider>
    </WeatherProvider>
  );
}

export default App;
