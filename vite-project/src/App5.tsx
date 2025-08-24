import { useEffect, useRef, useState } from "react";

interface CalendarProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
}

function Calendar(props: CalendarProps) {
  const { value: propsValue, defaultValue, onChange } = props;

  const [value, setValue] = useState(() => {
    if (propsValue !== undefined) {
      return propsValue;
    } else {
      return defaultValue;
    }
  });

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (propsValue === undefined && !isFirstRender.current) {
      setValue(propsValue);
    }
    isFirstRender.current = false;
  }, [propsValue]);

  const mergedValue = propsValue === undefined ? value : propsValue;

  function changeValue(date: Date) {
    if (propsValue === undefined) {
      setValue(date);
    }
    onChange?.(date);
  }

  return (
    <div>
      {mergedValue?.toLocaleDateString()}
      <div
        onClick={() => {
          changeValue(new Date("2024-5-1"));
        }}
      >
        2024-5-1
      </div>
      <div
        onClick={() => {
          changeValue(new Date("2024-5-2"));
        }}
      >
        2024-5-2
      </div>
      <div
        onClick={() => {
          changeValue(new Date("2024-5-3"));
        }}
      >
        2024-5-3
      </div>
    </div>
  );
}

function App() {
  // 示例1：受控模式（只传 value 和 onChange）
  const [controlledValue, setControlledValue] = useState(new Date());
  return (
    <Calendar
      value={controlledValue}
      onChange={(date) => {
        setControlledValue(date); // 父组件更新 value
        console.log("选中日期：", date.toLocaleDateString());
      }}
    />

    // 示例2：非受控模式（只传 defaultValue）
    // <Calendar
    //   defaultValue={new Date("2024-5-1")}
    //   onChange={(date) => {
    //     console.log("选中日期：", date.toLocaleDateString());
    //   }}
    // />
  );
}



export default App;
