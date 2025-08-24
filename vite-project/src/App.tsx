// import type { ChangeEvent } from "react";

// function App() {
//   function onChange(event: ChangeEvent<HTMLInputElement>) {
//     console.log(event.target.value);
//   }

//   return <input defaultValue={"guang"} onChange={onChange} />;
// }

// export default App;
import { useEffect, useRef } from "react";

function App() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => {
      console.log(inputRef.current?.value);
    }, 2000);
  }, []);

  return <input defaultValue={"guang"} ref={inputRef} />;
}

export default App;