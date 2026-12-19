import { useEffect, useState } from "react";

function EffectTimerPractice() {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const timerId = window.setInterval(() => {
            setSeconds((previousSeconds) => previousSeconds + 1);
        }, 1000);

        return () => {
            window.clearInterval(timerId)
        }
    },[]);


    return (
        <section>
            <h2>CraftFlow Practice Timer</h2>

            <p>Elapsed: {seconds} seconds</p>

            <button
                type="button"
                onClick={() => setSeconds(0)}
                className="bg-emerald-500 rounded-2xl px-3 py-1"
            >
                Reset
            </button>
        </section>
    );
}

export default EffectTimerPractice;