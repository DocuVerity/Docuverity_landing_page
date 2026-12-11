import { useCallback, useState } from 'react';
import Home from './pages/Home';
import { ScanLoader } from './components/site/ScanLoader';

export function App() {
  const [siteVisible, setSiteVisible] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const handleReveal = useCallback(() => setSiteVisible(true), []);
  const handleComplete = useCallback(() => setLoaderDone(true), []);

  return (
    <>
      {!loaderDone && (
        <ScanLoader onSiteReveal={handleReveal} onComplete={handleComplete} />
      )}
      {siteVisible && <Home />}
    </>
  );
}

export default App;
