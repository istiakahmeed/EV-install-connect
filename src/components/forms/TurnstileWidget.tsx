"use client";

import * as React from "react";
import Script from "next/script";
import type { TurnstileAction } from "@/lib/security/turnstile";

type TurnstileWidgetId = string;

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove?: (widgetId: TurnstileWidgetId) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileWidgetHandle {
  reset: () => void;
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

export const isClientTurnstileActive = Boolean(SITE_KEY);

export const TurnstileWidget = React.forwardRef<
  TurnstileWidgetHandle,
  {
    action: TurnstileAction;
    onTokenChange: (token: string) => void;
    className?: string;
  }
>(function TurnstileWidget({ action, onTokenChange, className }, ref) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const widgetIdRef = React.useRef<TurnstileWidgetId | null>(null);
  const callbackRef = React.useRef(onTokenChange);
  callbackRef.current = onTokenChange;

  const renderWidget = React.useCallback(() => {
    if (
      !SITE_KEY ||
      !containerRef.current ||
      widgetIdRef.current !== null ||
      typeof window === "undefined" ||
      !window.turnstile
    ) {
      return;
    }

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      action,
      theme: "light",
      callback: (token: string) => callbackRef.current(token),
      "expired-callback": () => callbackRef.current(""),
      "error-callback": () => callbackRef.current(""),
    });
  }, [action]);

  React.useEffect(() => {
    renderWidget();
    if (widgetIdRef.current !== null || !SITE_KEY) {
      return () => {
        if (widgetIdRef.current !== null && typeof window !== "undefined") {
          window.turnstile?.remove?.(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      };
    }

    // Fallback poll in case the Turnstile script finished loading before
    // this component mounted or after a client-side route transition.
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (window.turnstile && widgetIdRef.current === null) {
        renderWidget();
      }
      if (widgetIdRef.current !== null || attempts >= 40) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => {
      window.clearInterval(timer);
      if (widgetIdRef.current !== null && typeof window !== "undefined") {
        window.turnstile?.remove?.(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [renderWidget]);

  React.useImperativeHandle(
    ref,
    () => ({
      reset() {
        if (
          widgetIdRef.current !== null &&
          typeof window !== "undefined" &&
          window.turnstile
        ) {
          window.turnstile.reset(widgetIdRef.current);
        }
        callbackRef.current("");
      },
    }),
    []
  );

  if (!SITE_KEY) {
    return null;
  }

  return (
    <div className={className}>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
        onReady={renderWidget}
      />
      <div ref={containerRef} />
    </div>
  );
});
