import { useEffect, useState } from "react";

function EffectPractice() {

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
        </section>
    );
}

export default EffectPractice;