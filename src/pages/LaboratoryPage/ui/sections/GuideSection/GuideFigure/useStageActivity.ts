import { useEffect, useState, type RefObject } from "react";

/** Чи варто малювати сцену: елемент у в'юпорті й вкладка не схована. */
export const useStageActivity = (ref: RefObject<HTMLElement | null>) => {
  const [isInView, setIsInView] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(
    () => document.visibilityState === "visible",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) =>
      setIsInView(entry.isIntersecting),
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    const update = () =>
      setIsPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);

    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return isInView && isPageVisible;
};
