"use client";

import { useEffect, useRef, useState } from "react";

const PROTOTYPE_MESSAGE_SOURCE = "elia-prototype";

export default function PrototypeFrame({
  src,
  title,
  id,
  className = "",
}: {
  src: string;
  title: string;
  id?: string;
  className?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.source !== PROTOTYPE_MESSAGE_SOURCE) return;
      if (typeof data.height === "number" && data.height > 0) {
        setHeight(data.height);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div
      id={id}
      className={`relative w-full overflow-hidden rounded-md ${className}`}
      style={height ? { height } : { aspectRatio: "890 / 771" }}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
