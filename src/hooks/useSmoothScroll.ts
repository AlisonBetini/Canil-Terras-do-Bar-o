import { useCallback } from "react";

/**
 * Retorna uma função que rola suavemente até a seção alvo,
 * compensando a altura fixa do header.
 */
export function useSmoothScroll(offset = 88) {
  return useCallback(
    (targetId: string) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [offset]
  );
}
