import { useEffect } from "react";
import type { DependencyList } from "react";

export default function useAsyncEffect(
  callback: () => Promise<void>,
  dependencies?: DependencyList
): void {
  useEffect(() => void callback(), dependencies);
}
