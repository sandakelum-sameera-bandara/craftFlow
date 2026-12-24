import { useState, useEffect } from 'react';

function EffectTimerPractice(){

    const [second, setSecond] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setSecond((prevSecond) => prevSecond + 1)
        }, 1000)
        return() => {
            window.clearInterval(timer)
        }
    })

    return(
        <div className='flex flex-col items-center justify-center'>
            <p className='font-semibold'>CraftFlow Configuration Timer</p>
            {second}

            <button
                type='button'
                onClick={() => setSecond(0)}
                className='bg-teal-500 rounded-2xl text-white px-3 py-1 border-teal-900'
            >
                Reset available
            </button>
        </div>
    )

}

export default EffectTimerPractice;

// instead of relying on the seconds variable captured when the effect was created?