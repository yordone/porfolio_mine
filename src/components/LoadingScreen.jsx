import { useEffect, useState } from 'react';
import './LoadingScreen.css';

const COLS = 15;
const ROWS = 15;
const TOTAL_TILES = COLS * ROWS;

export default function LoadingScreen({ logo }) {
  const [isLoading, setIsLoading] = useState(true);
  const [tiles, setTiles] = useState([]);
  const [hiddenTiles, setHiddenTiles] = useState(new Set());
  const [hideText, setHideText] = useState(false);

  useEffect(() => {
    // Generate grid indices
    const tileIndices = Array.from({ length: TOTAL_TILES }, (_, i) => i);
    setTiles(tileIndices);

    // Shuffle the indices
    const shuffled = [...tileIndices].sort(() => Math.random() - 0.5);

    // After a short initial delay, start hiding tiles one by one
    const sequenceStart = setTimeout(() => {
      shuffled.forEach((index, i) => {
        setTimeout(() => {
          setHiddenTiles(prev => {
            const next = new Set(prev);
            next.add(index);
            return next;
          });
        }, i * 10); // 10ms delay between each tile disappearing
      });

      // After all tiles have started disappearing, fade out the logo
      setTimeout(() => {
        setHideText(true);
        // Wait for the logo fade out transition to finish, then unmount
        setTimeout(() => {
          setIsLoading(false);
        }, 500); 
      }, TOTAL_TILES * 10 + 300);
    }, 500); // 500ms initial pause

    return () => clearTimeout(sequenceStart);
  }, []);

  if (!isLoading) return null;

  return (
    <div className={`loading-screen ${hideText ? 'fade-out-bg' : ''}`}>
      <div className="loading-grid">
        {tiles.map((tile) => (
          <div
            key={tile}
            className={`loading-tile ${hiddenTiles.has(tile) ? 'hidden' : ''}`}
          />
        ))}
      </div>
      <div className={`loading-logo-wrapper ${hideText ? 'hidden' : ''}`}>
        <h1 className="loading-logo">{logo}</h1>
      </div>
    </div>
  );
}
