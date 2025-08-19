import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';

interface GuangProps {
  name: string;
}

interface GuangRef {
  aaa: () => void;
}

const WrapedGuang = forwardRef<GuangRef, GuangProps>((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    aaa() {
      inputRef.current?.focus();
    }
  }), [inputRef]);

  return (
    <div>
      <input ref={inputRef} />
      <div>{props.name}</div>
    </div>
  );
});

function App() {
  const ref = useRef<GuangRef>(null);
 
  useEffect(() => {
    ref.current?.aaa();
  }, []);

  return (
    <div className="App">
      <WrapedGuang name="guang" ref={ref} />
    </div>
  );
}

export default App;