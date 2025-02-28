"use client"
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

const LoadingIndicator = () => (
  <div className="flex items-center justify-center w-screen h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-400"></div>
  </div>
);

const ReactPlayer = dynamic(() => import("react-player/lazy"), {
  ssr: false,
  loading: () => <LoadingIndicator />
});

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden p-0 m-0">
      {isClient && (
        <ReactPlayer
          url="/videos/comingsoon.mp4"
          width="100vw"
          height="100vh"
          loop
          playing
          playsinline
          muted
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            margin: 0,
            padding: 0
          }}
          config={{
            file: {
              attributes: {
                preload: "auto",
                style: { 
                  objectFit: 'cover',
                  width: '100vw',
                  height: '100vh'
                }
              }
            }
          }}
        />
      )}
    </div>
  );
}