import { count } from "console";
import { memo, useCallback, useEffect, useState,useMemo } from "react";

function Aaa() {
  const [, setNum] = useState(1);

  const [count, setCount] = useState(2);

  useEffect(() => {
    setInterval(() => {
      setNum(Math.random());
    }, 2000);
  }, []);

const bbbCallback = useCallback(function () {
  // xxx
}, []);
  const count2 = useMemo(() => {
    return count * 10;
  }, [count]);
  return (
    <div>
      <MemoBbb count={count2}></MemoBbb>
    </div>
  );
}

interface BbbProps {
  count: number;
}

function Bbb(props: BbbProps) {
  console.log("bbb render" + props.count);
  return <h2>{props.count}</h2>;
}

const MemoBbb = memo(Bbb);

export default Aaa;
