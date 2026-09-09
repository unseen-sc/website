"use client";

import { useEffect, useState } from "react";

export type LatestVersion = {
  latest: string;
  publishedAt: string;
  notes: string | null;
  hasDownload: boolean;
};

type State =
  | { status: "loading" }
  | { status: "ready"; data: LatestVersion }
  | { status: "error" };

const API_BASE = "https://api.unseen.cv";

export function useLatestVersion(): State {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE}/version`)
      .then((res) => {
        if (!res.ok) throw new Error(`status ${res.status}`);
        return res.json();
      })
      .then((envelope: { data: LatestVersion }) => {
        if (!cancelled) setState({ status: "ready", data: envelope.data });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export const DOWNLOAD_URL = `${API_BASE}/version/download`;
