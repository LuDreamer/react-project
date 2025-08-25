import React, { useState } from "react";
import "./index.css";

//增加两个参数，组件使用非受控模式
interface CalendarProps {
  defaultValue?: Date; // 非受控模式：外部传入初始日期（可选）
  onChange?: (date: Date) => void; // 日期变更时的回调
}

// //暴露一些此组件的api，提供ref
// interface CalendarRef {
//   getDate: () => Date;
//   setDate: (date: Date) => void;
// }

// 实现 useControllableValue 函数，这里做简单非受控逻辑，若要受控需扩展
// 实现 useControllableValue 函数，这里做简单非受控逻辑，若要受控需扩展
function useControllableValue<T>(props: { defaultValue?: T }, { defaultValue }: { defaultValue: T }): [T, (value: T) => void] {
  const [state, setState] = useState(props.defaultValue || defaultValue);
  return [state, setState];
}
const Calendar: React.FC<CalendarProps> = (props) => {

   const { defaultValue = new Date(), onChange } = props;

const [date, setDate] = useControllableValue(props, {
  defaultValue: new Date(),
});


  //state保存当前日期，默认值今天
  // const [date, setDate] = useState(new Date())
  //左右按钮逻辑，切换上下月第一天
  const handlePreMonth = () => {
    setDate(new Date(date.getFullYear(),date.getMonth()-1,1))
  }
    const handleNextMonth = () => {
      setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));
    };
  const monthNames = [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月",
  ];

  //解决日期部分
  const daysOfMonth = (year: number, month: number)=>{
    return new Date(year,month+1,0).getDate()
  }//计算当前月有几天
  const firstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };//第一天是星期几

  //渲染日期
  const renderDate = () => {
    const days = []
    const daysCount=daysOfMonth(date.getFullYear(),date.getMonth())
    const firstDay = firstDayOfMonth(date.getFullYear(), date.getMonth())
    //遍历渲染，firstDay前面是空
     for (let i = 0; i < firstDay; i++) {
       days.push(<div key={`empty-${i}`} className='empty'></div>);
     }
     for (let i = 1; i <= daysCount; i++) {
       const clickHandler = () => {
         const curDay = new Date(date.getFullYear(), date.getMonth(), i)
         setDate(curDay)
         onChange?.(curDay)
        // alert(curDay.toLocaleDateString("zh-CN"));
      }
       
       if (i === date.getDate()) {
         days.push(
           <div
             key={i}
             className='day selected '
             onClick={() => clickHandler()}
           >
             {i}
           </div>
         );
       }else
         days.push(
           <div key={i} className='day' onClick={() => clickHandler()}>
             {i}
           </div>
         );
     }

     return days;
  }
  return (
    <div className='calendar'>
      <div className='header'>
        <button onClick={handlePreMonth}>&lt;</button>
        <div>{date.getFullYear()}年{ monthNames[date.getMonth()]}</div>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>
      <div className='days'>
        <div className='day'>日</div>
        <div className='day'>一</div>
        <div className='day'>二</div>
        <div className='day'>三</div>
        <div className='day'>四</div>
        <div className='day'>五</div>
        <div className='day'>六</div>
        {renderDate()}
      </div>
    </div>
  );
}



function Test() {
  // 如果要使用受控模式，需给 Calendar 组件补充 value 属性定义并修改逻辑
  // 目前先按非受控示例，若用受控，调整如下：
  // const [date, setDate] = useState(new Date());
  // return <Calendar value={date} onChange={setDate} />

  return (
    <Calendar
      defaultValue={new Date()}
      onChange={(newDate) => {
        alert(newDate.toLocaleDateString());
      }}
    />
  );
}
export default Test;
