"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";

const REFRESH_DEBOUNCE_MS = 150;
const GOAWAY_BASE_DELAY_MS = 3_000;
const GOAWAY_MAX_DELAY_MS = 30_000;

/**
 * Listens to server-relayed draft update notifications (SSE) while Draft Mode is active.
 * Keeps SANITY_API_READ_TOKEN strictly on the server (browserToken: false).
 */
export default function DraftModeLiveRelay() {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    let source: EventSource | null = null;
    let goAwayAttempts = 0;

    const scheduleRefresh = () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
      refreshTimerRef.current = setTimeout(() => {
        refreshTimerRef.current = null;
        startTransition(() => {
          router.refresh();
        });
      }, REFRESH_DEBOUNCE_MS);
    };

    const connect = () => {
      if (!active) return;
      source = new EventSource("/api/draft-mode/live");

      source.addEventListener("ready", () => {
        goAwayAttempts = 0;
      });

      source.addEventListener("update", () => {
        scheduleRefresh();
      });

      source.addEventListener("goaway", () => {
        source?.close();
        source = null;
        if (!active) return;
        const delay = Math.min(
          GOAWAY_BASE_DELAY_MS * 2 ** goAwayAttempts,
          GOAWAY_MAX_DELAY_MS
        );
        goAwayAttempts += 1;
        reconnectTimerRef.current = setTimeout(() => {
          reconnectTimerRef.current = null;
          connect();
        }, delay);
      });

      source.addEventListener("error", () => {
        // Close if the server rejected the stream (e.g. Draft Mode disabled -> 401/503).
        if (source?.readyState === EventSource.CLOSED) {
          source = null;
        }
      });
    };

    connect();

    return () => {
      active = false;
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
        refreshTimerRef.current = null;
      }
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      source?.close();
      source = null;
    };
  }, [router, startTransition]);

  return null;
}
