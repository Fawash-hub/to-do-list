import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                Count: {count}
            </h1>
            <div className="flex flex-wrap gap-3">
                <button
                    type="button"
                    className="rounded-lg border border-emerald-600 bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 hover:border-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
                    onClick={() => setCount(count + 1)}
                >
                    Increment
                </button>
                <button
                    type="button"
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
                    onClick={() => setCount(count - 1)}
                >
                    Decrement
                </button>
            </div>
        </>
    );

}

export default function CounterPage() {
    return (
        <>
        <Counter />
        </>
    )
}