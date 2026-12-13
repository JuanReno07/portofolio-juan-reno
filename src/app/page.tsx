"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFｦｧｨｩｪｫｬｭｮｯ<>/\\[]{}=+*#$%&@";
    const fontSize = 16;
    let cols = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / fontSize);
      drops = [];
      for (let i = 0; i < cols; i++) drops[i] = Math.random() * -100;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(0,6,0,0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = fontSize + "px monospace";
      for (let i = 0; i < drops.length; i++) {
        const ch = chars.charAt(Math.floor(Math.random() * chars.length));
        const y = drops[i] * fontSize;
        ctx.fillStyle = Math.random() > 0.975 ? "#eafff2" : "#00ff66";
        ctx.fillText(ch, i * fontSize, y);
        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };
    const timer = window.setInterval(draw, 45);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="deface-root">
      <canvas ref={canvasRef} className="deface-matrix" />
      <div className="deface-vignette" />
      <div className="deface-scanlines" />

      <main className="deface-wrap">
        <div className="deface-tag">// system compromised //</div>
        <h1 className="deface-title" data-text="HACKED BY PIQOOE">
          <span className="deface-by">HACKED BY</span>
          <span className="deface-name">PIQOOE</span>
        </h1>

        <div className="deface-box">
          <div className="deface-row">
            <span className="deface-k">target</span>
            <span className="deface-v">portofolio-juan-reno.vercel.app</span>
          </div>
          <div className="deface-row">
            <span className="deface-k">owner</span>
            <span className="deface-v">Yosafat Juan Reno</span>
          </div>
          <div className="deface-row">
            <span className="deface-k">stack</span>
            <span className="deface-v">Next.js / Vercel</span>
          </div>
          <div className="deface-row">
            <span className="deface-k">status</span>
            <span className="deface-v">
              DEFACED<span className="deface-cursor" />
            </span>
          </div>
        </div>

        <div className="deface-foot">root@piqooe:~# whoami &rarr; piqooe</div>
      </main>
    </div>
  );
}
