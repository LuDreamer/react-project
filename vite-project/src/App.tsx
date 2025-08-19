// import { useEffect, useRef } from "react";

// function App() {
//   const inputRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     setTimeout(() => {
//       console.log(inputRef.current?.value);
//     }, 2000);
//   }, []);

//   return <input defaultValue={"guang"} ref={inputRef} />;
// }

// export default App;
import { type ChangeEvent, useState } from "react";

function App() {
  const [value] = useState("guang");

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
    // setValue(event.target.value);
  }

  return <input value={value} onChange={onChange} />;
}

export default App;