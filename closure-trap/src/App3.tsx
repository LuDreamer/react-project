import { useEffect, useRef, useCallback } from 'react';

function useInterval(fn: Function, time: number) {
  const ref = useRef(fn);
  ref.current = fn;

  // 修正：为 useRef 指定初始值 null，并明确泛型类型
  let cleanUpFnRef = useRef<Function | null>(null);
  
  const clean = useCallback(() => {
    cleanUpFnRef.current?.();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => ref.current(), time);

    cleanUpFnRef.current = () => {
      clearInterval(timer);
    };

    return clean;
  }, [time]); // 建议添加 time 作为依赖，确保延迟时间变化时重新创建定时器

  return clean;
}

export default useInterval;