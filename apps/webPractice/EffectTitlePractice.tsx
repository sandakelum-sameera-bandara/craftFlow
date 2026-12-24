import { useEffect, useState } from 'react';


const EffectTitlePractice = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `CraftFlow | Shortlist (${count})`;
    }, [count])






    // const [count, setCount] = useState(0);

    // useEffect(() => {
    //     document.title = `CraftFlow | Count: ${count}`;     
    // }, [count]);

    // useEffect(() => {
    //     function handleResize(){
    //         console.log(`Window width: ${window.innerWidth}`);
    //     }
    //     window.addEventListener("resize", handleResize);

    //     return() => {
    //         window.removeEventListener("resize", handleResize)
    //     }
    // },[]);
 


  
    return (
        <div className='flex gap-3 justify-center'>

            <button
                type='button'
                onClick={() => setCount(count + 1)}
                className='bg-teal-500 rounded-2xl text-white px-3 py-1 border-teal-900'
            >
                Increment
            </button>
            <button
                type='button'
                onClick={() => setCount((prev) => Math.max(0, prev - 1))}
                className='bg-teal-500 rounded-2xl text-white px-3 py-1 border-teal-900'
            >
                Decrement
            </button>
        </div>
    )
}

export default EffectTitlePractice