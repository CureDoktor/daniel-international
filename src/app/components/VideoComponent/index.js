"use client";
import Video from "next-video";

export default function VideoComponent(source) {
  return (
    <div className="overflow-hidden rounded-2xl bg-ink shadow-lift">
      <Video
        src={
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
        }
      />
    </div>
  );
}
