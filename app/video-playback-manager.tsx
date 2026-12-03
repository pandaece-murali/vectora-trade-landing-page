"use client";

import { useEffect } from "react";

type YouTubePlayer = {
  pauseVideo: () => void;
};

type YouTubeStateChangeEvent = {
  data: number;
  target: YouTubePlayer;
};

type YouTubeIframeApi = {
  Player: new (
    iframe: HTMLIFrameElement,
    options: {
      events: {
        onStateChange: (event: YouTubeStateChangeEvent) => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: {
    PLAYING: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeIframeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function VideoPlaybackManager() {
  useEffect(() => {
    const iframes = Array.from(
      document.querySelectorAll<HTMLIFrameElement>(".video-frame iframe"),
    );
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video"));
    const players: YouTubePlayer[] = [];
    let active = true;
    let initialized = false;

    const pauseOthers = (activePlayer?: YouTubePlayer, activeVideo?: HTMLVideoElement) => {
      players.forEach((player) => {
        if (player !== activePlayer) {
          player.pauseVideo();
        }
      });
      videos.forEach((video) => {
        if (video !== activeVideo) {
          video.pause();
        }
      });
    };

    const initializePlayers = () => {
      const youtube = window.YT;
      if (!active || !youtube || initialized) {
        return;
      }

      initialized = true;
      iframes.forEach((iframe) => {
        const player = new youtube.Player(iframe, {
          events: {
            onStateChange: (event) => {
              if (event.data === youtube.PlayerState.PLAYING) {
                pauseOthers(event.target);
              }
            },
          },
        });
        players.push(player);
      });
    };

    const previousReadyCallback = window.onYouTubeIframeAPIReady;
    const handleApiReady = () => {
      previousReadyCallback?.();
      initializePlayers();
    };

    const handleVideoPlay = (activeVideo: HTMLVideoElement) => {
      pauseOthers(undefined, activeVideo);
    };
    const videoPlayHandlers = videos.map((video) => {
      const handler = () => handleVideoPlay(video);
      video.addEventListener("play", handler);
      return { video, handler };
    });

    if (window.YT?.Player) {
      initializePlayers();
    } else {
      window.onYouTubeIframeAPIReady = handleApiReady;
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => {
          console.error("Could not load the YouTube IFrame Player API.");
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      active = false;
      videoPlayHandlers.forEach(({ video, handler }) => {
        video.removeEventListener("play", handler);
      });
      if (window.onYouTubeIframeAPIReady === handleApiReady) {
        window.onYouTubeIframeAPIReady = previousReadyCallback;
      }
    };
  }, []);

  return null;
}
