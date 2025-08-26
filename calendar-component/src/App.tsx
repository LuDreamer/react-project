import dayjs from "dayjs";
import Calendar from "./Calendar";

function App() {
  return (
    <div className='App'>
      {/* 利用dayjs传递value */}
      <Calendar value={dayjs('2023-01-01')}></Calendar>
    </div>
  );
}

export default App;
