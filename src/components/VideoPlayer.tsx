import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

interface VideoPlayerProps {
  url: string;
  autoPlay?: boolean;
  onError?: (error: Error) => void;
}

export const VideoPlayer = ({ url, autoPlay = true, onError }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setError(null);
    setIsLoading(true);

    if (Hls.isSupported() && url.includes('.m3u8')) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        if (autoPlay) {
          video.play().catch(err => {
            console.error('Auto-play failed:', err);
            setError('Auto-play failed. Click to play.');
          });
        }
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error('HLS error:', data);
        if (data.fatal) {
          setIsLoading(false);
          const errorMsg = 'Stream error. The channel may be offline.';
          setError(errorMsg);
          onError?.(new Error(errorMsg));
        }
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        if (autoPlay) {
          video.play().catch(err => {
            console.error('Auto-play failed:', err);
            setError('Auto-play failed. Click to play.');
          });
        }
      });

      video.addEventListener('error', () => {
        setIsLoading(false);
        setError('Failed to load stream. The channel may be offline.');
      });

      return () => {
        video.removeAttribute('src');
        video.load();
      };
    } else {
      video.src = url;
      setIsLoading(false);
    }
  }, [url, autoPlay, onError]);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <div className="relative w-full bg-black aspect-video">
      <video
        ref={videoRef}
        className="w-full h-full"
        controls
        playsInline
      />
      
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-white text-lg">Loading stream...</p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center p-6">
            <div className="text-red-500 text-6xl mb-4">⚠</div>
            <p className="text-white text-xl mb-4">{error}</p>
            <button
              onClick={handlePlay}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
