
import { useCounterStore } from "./components/Counter";

function CounterValue() {

    const count = useCounterStore((state) => state.count);

  return (
    <h2>Count: {count}</h2>
  )
}

export default CounterValue;