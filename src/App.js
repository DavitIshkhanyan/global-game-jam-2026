import { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = './game/Build/Build.loader.js';
    script.async = true;

    script.onload = () => {
      if (window.createUnityInstance && canvasRef.current) {
        window.createUnityInstance(canvasRef.current, {
          dataUrl: '/game/Build/Build.data.unityweb',
          frameworkUrl: '/game/Build/Build.framework.js.unityweb',
          codeUrl: '/game/Build/Build.wasm.unityweb',
          streamingAssetsUrl: '/game/StreamingAssets',
          companyName: 'TommyGunn',
          productName: 'Mask Roulette',
          productVersion: '0.1',
        }, (progress) => {
          setLoadingProgress(Math.round(progress * 100));
        }).then((_unityInstance) => {
          setIsLoading(false);
          console.log('Unity instance loaded successfully');
        }).catch((message) => {
          console.error('Error loading Unity instance:', message);
          alert('Failed to load game: ' + message);
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mask Roulette</h1>
        <p className="subtitle">A Unity Game Experience</p>
      </header>

      <main className="game-container">
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading Game... {loadingProgress}%</p>
          </div>
        )}
        <div className="game-wrapper">
          <canvas
            ref={canvasRef}
            id="unity-canvas"
            width="1920"
            height="1080"
            tabIndex="-1"
          />
        </div>
      </main>

      <footer className="App-footer">
        <p>&copy; 2026 TommyGunn | Made with Unity</p>
      </footer>
    </div>
  );
}

export default App;
