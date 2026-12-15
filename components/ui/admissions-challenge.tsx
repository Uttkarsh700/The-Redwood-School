"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

export function AdmissionsChallenge({ siteKey }: { siteKey: string }) {
  const element = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [token, setToken] = useState("");
  useEffect(() => {
    const api = window.turnstile;
    if (!loaded || !api || !element.current) return;
    const widget = api.render(element.current, {
      sitekey: siteKey, action: "book_a_call", size: "flexible", "response-field": false,
      callback: (value: string) => { setToken(value); setFailed(false); },
      "expired-callback": () => setToken(""),
      "error-callback": () => { setToken(""); setFailed(true); },
    });
    return () => api.remove(widget);
  }, [loaded, siteKey]);
  return <div>
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
      onReady={() => setLoaded(true)} onError={() => setFailed(true)} />
    <div ref={element} />
    <input type="hidden" name="turnstileToken" value={token} />
    {failed && <p role="alert">The security check couldn’t load. Check your connection and retry.</p>}
  </div>;
}
