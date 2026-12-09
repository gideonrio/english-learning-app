'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Settings, Volume2, Maximize, SkipBack, SkipForward } from 'lucide-react';
import { useLearning } from '@/context/LearningContext';

interface VideoLessonPlayerProps {
  id: string;
  videoSrc?: string;
  audioSrc?: string;
  title: string;
  description?: string;
  thumbnail?: string;
  onEnded?: () => void;
}

export default function VideoLessonPlayer({ 
  id, 
  videoSrc, 
  audioSrc, 
  title, 
  description,
  thumbnail,
  onEnded 
}: VideoLessonPlayerProps) {
  const { 
    playbackSpeed, 
    setPlaybackSpeed, 
    playingAudioId, 
    playAudio, 
    pauseAudio,
    currentTime,
    duration,
    isAudioPlaying,
    audioError,
    seekAudio,
  } = useLearning();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [customSpeed, setCustomSpeed] = useState(playbackSpeed);
  const [volume, setVolume] = useState(100);
  const [showControls, setShowControls] = useState(true);
  const isCurrent = playingAudioId === id;
  const hasError = isCurrent && !!audioError;

  const speedOptions = [
    { label: 'Back', value: 'back' },
    { label: 'Custom', value: 'custom' },
    { label: '4x', value: 4 },
    { label: '3x', value: 3 },
    { label: '2x', value: 2 },
    { label: '1.5x', value: 1.5 },
    { label: '1x', value: 1 },
    { label: '0.75x', value: 0.75 },
    { label: '0.5x', value: 0.5 },
  ];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  useEffect(() => {
    const timer = setTimeout(() => setShowControls(false), 3000);
    return () => clearTimeout(timer);
  }, [showControls]);

  const togglePlay = () => {
    if (isCurrent && isAudioPlaying) {
      pauseAudio();
      if (videoRef.current) videoRef.current.pause();
    } else {
      playAudio(id, audioSrc || videoSrc || '', title, onEnded);
      if (videoRef.current) videoRef.current.play();
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (isCurrent && !hasError) {
      seekAudio((val / 100) * duration);
      if (videoRef.current) {
        videoRef.current.currentTime = (val / 100) * duration;
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val / 100;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSpeedSelect = (value: number | string) => {
    if (value === 'back') {
      setShowSpeedMenu(false);
      return;
    }
    if (value === 'custom') {
      return; // Stay on menu for custom input
    }
    if (typeof value === 'number') {
      setPlaybackSpeed(value);
      setCustomSpeed(value);
      setShowSpeedMenu(false);
    }
  };

  const handleCustomSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const speed = parseFloat(e.target.value);
    if (speed >= 0.25 && speed <= 5) {
      setCustomSpeed(speed);
    }
  };

  const applyCustomSpeed = () => {
    setPlaybackSpeed(customSpeed);
    setShowSpeedMenu(false);
  };

  const skipTime = (seconds: number) => {
    if (isCurrent) {
      const newTime = Math.max(0, Math.min(duration, currentTime + seconds));
      seekAudio(newTime);
      if (videoRef.current) {
        videoRef.current.currentTime = newTime;
      }
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl group aspect-video max-w-5xl mx-auto">
      {/* Video/Thumbnail */}
      {videoSrc ? (
        <video 
          ref={videoRef}
          src={videoSrc}
          poster={thumbnail}
          className="w-full h-full object-contain"
          onClick={() => setShowControls(!showControls)}
          onMouseMove={() => setShowControls(true)}
        />
      ) : (
        <div 
          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800"
          onClick={() => setShowControls(!showControls)}
          onMouseMove={() => setShowControls(true)}
        >
          {thumbnail ? (
            <img src={thumbnail} alt={title} className="w-full h-full object-cover opacity-40" />
          ) : (
            <div className="text-white/20 text-6xl">🎧</div>
          )}
        </div>
      )}

      {/* Title Overlay (Top) */}
      <div className={`absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-6 transition-opacity ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <h3 className="text-white font-bold text-xl">{title}</h3>
        {description && <p className="text-white/70 text-sm mt-1">{description}</p>}
      </div>

      {/* Center Play Button */}
      {!isAudioPlaying && (
        <button
          onClick={togglePlay}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 z-10"
        >
          <Play size={36} className="text-blue-600 ml-2" />
        </button>
      )}

      {/* Speed Control Menu Overlay */}
      {showSpeedMenu && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-80 max-h-[500px] overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Playback Speed</h3>
            </div>
            
            {/* Custom Speed Slider */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <div className="text-center mb-4">
                <span className="text-2xl font-bold text-blue-600">{customSpeed.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.25"
                max="5"
                step="0.05"
                value={customSpeed}
                onChange={handleCustomSpeedChange}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-slate-200 dark:bg-slate-700"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>0.25x</span>
                <span>5x</span>
              </div>
              <button
                onClick={applyCustomSpeed}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition-all"
              >
                Apply Custom Speed
              </button>
            </div>

            {/* Speed Presets */}
            <div className="max-h-64 overflow-y-auto">
              {speedOptions.map((option) => (
                <button
                  key={option.label}
                  onClick={() => handleSpeedSelect(option.value)}
                  className={`w-full px-6 py-3.5 text-left font-medium transition-colors ${
                    option.value === 'back' 
                      ? 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20' 
                      : option.value === 'custom'
                      ? 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                      : typeof option.value === 'number' && playbackSpeed === option.value
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {option.label}
                  {typeof option.value === 'number' && option.value === playbackSpeed && (
                    <span className="float-right">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Controls Overlay (Bottom) */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 transition-opacity ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress Bar */}
        <div className="mb-4">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            disabled={!isCurrent || hasError}
            className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-white/30"
          />
          <div className="flex justify-between text-xs text-white/80 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              disabled={hasError}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-white/90 text-blue-600 transition-all"
            >
              {isAudioPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
            </button>

            {/* Skip Backward */}
            <button
              onClick={() => skipTime(-10)}
              className="text-white hover:text-blue-400 transition-colors"
              title="Rewind 10s"
            >
              <SkipBack size={24} />
            </button>

            {/* Skip Forward */}
            <button
              onClick={() => skipTime(10)}
              className="text-white hover:text-blue-400 transition-colors"
              title="Forward 10s"
            >
              <SkipForward size={24} />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <Volume2 size={20} className="text-white" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="w-24 h-1.5 rounded-lg appearance-none cursor-pointer accent-white bg-white/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Speed Control Button */}
            <button
              onClick={() => setShowSpeedMenu(!showSpeedMenu)}
              className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white font-bold text-sm transition-all"
            >
              <Settings size={18} />
              <span>{playbackSpeed}x</span>
            </button>

            {/* Fullscreen */}
            <button
              onClick={() => {
                if (videoRef.current?.requestFullscreen) {
                  videoRef.current.requestFullscreen();
                }
              }}
              className="text-white hover:text-blue-400 transition-colors"
            >
              <Maximize size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center text-white">
            <p className="text-lg font-bold mb-2">⚠️ Media Error</p>
            <p className="text-sm text-white/70">Unable to load media file</p>
          </div>
        </div>
      )}
    </div>
  );
}
