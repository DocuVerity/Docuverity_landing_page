import { useCallback, useState } from 'react';
import Home from './pages/Home';
import { ScanLoader } from './components/site/ScanLoader';

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleComplete = useCallback(() => setLoaderDone(true), []);

  return (
    <>
      {!loaderDone && <ScanLoader onComplete={handleComplete} />}
      <Home />
    </>
  );
}

export default App;
