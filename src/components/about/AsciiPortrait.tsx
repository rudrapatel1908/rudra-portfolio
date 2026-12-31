"use client";

import { useStudio } from "../studio/Studio";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { mountPortrait } from "./portraitMotion";

export default function AsciiPortrait() {
  const { settings: { paused } } = useStudio();
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded || !canvas.current || !image.current || !button.current) return;
    return mountPortrait(canvas.current, image.current, button.current, paused);
  }, [loaded, paused]);

  return (
    <figure className="mx-auto w-full max-w-[430px] md:max-w-[min(430px,57svh)]">
      <button ref={button} type="button" disabled={!loaded}
        aria-label="Toggle ASCII portrait. In ASCII mode, drag the letters to stretch them." aria-pressed="false"
        className="group select-none block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254bd8]">
        <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#081329]">
          <Image ref={image} src="/rudra-grey.webp" alt="Rudra Patel wearing glasses and a grey jacket"
            draggable={false} fill unoptimized className="object-cover object-top scale-[1.59] origin-[55%_0%]" onLoad={() => setLoaded(true)} />
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
        </span>
        <span aria-hidden="true" className="mt-2 flex min-h-11 items-center justify-between font-mono text-xs">
          <span data-ink="" style={{width:"36%",maxWidth:125,height:48,background:"url(/rudra-signature.webp) left center / contain no-repeat"}} />
          <span data-hint="" style={{color:"var(--sea,#086c70)",fontSize:"clamp(10px,2.5vw,12px)"}}>View ASCII ↗</span>
        </span>
      </button>
    </figure>
  );
}
