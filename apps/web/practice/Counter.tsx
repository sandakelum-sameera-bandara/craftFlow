import { useState } from "react"

const Counter = () => {

    const [count, setCount] = useState(0);

    return (
        <div className="flex-col m-5 items-center rounded-xl bg-slate-500 p-6 shadow-md">
            <h2 className="text-sm font-bold">
                Count: {count}
            </h2>

            <div className="mt-5 flex gap-3 justify-center">                
                <button
                    onClick={() => setCount(count + 1)}
                    className="bg-slate-300 px-3 py-1 rounded-full mt-4"
                >
                    Increase
                </button>
                <button
                    onClick={() => setCount((prev) => Math.max(0, prev - 1))}
                    className="bg-slate-300 px-3 py-1 rounded-full mt-4"
                >
                    Decrease
                </button>
                <button
                    onClick={() => setCount(0)}
                    className="bg-slate-300 px-3 py-1 rounded-full mt-4"
                >
                    Reset
                </button>
            </div>



        </div>
    )
    }

export default Counter