"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getYear() {
  return String(new Date().getFullYear());
}

function getServerYear() {
  return "";
}

export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return <>{year}</>;
}
