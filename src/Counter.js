import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return(
        <>
            <h2>Count:<span data-testid='count'>{count}</span></h2>

            <button onClick={() => setCount(count + 1)}>+</button>
        </>
    )
}