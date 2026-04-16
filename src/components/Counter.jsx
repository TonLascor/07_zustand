import { useCounterStore } from "../store/counterStore";

export function Counter() {
    const { count, increase, decrease, reset } = useCounterStore();

    return(
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    )

}