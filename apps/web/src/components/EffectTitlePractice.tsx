import { useEffect, useState } from 'react';


const EffectTitlePractice = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `CraftFlow | Count: ${count}`;     
    }, [count]);

    useEffect(() => {
        function handleResize(){
            console.log(`Window width: ${window.innerWidth}`);
        }
        window.addEventListener("resize", handleResize);

        return() => {
            window.removeEventListener("resize", handleResize)
        }
    },[]);
 


  
    return (
        <div>

            {/* <p>Current Window Width: {currentWindowSize}</p> */}
            <button
                type='button'
                onClick={() => setCount(count + 1)}
                className='bg-teal-500 rounded-2xl px-3 py-1'
            >
                Increase
            </button>

            <button
                type='button'
                onClick={() => setCount((prev) => Math.max(0, prev - 1))}
                className='bg-teal-500 rounded-2xl px-3 py-1'
            >
                decrease
            </button>
        </div>
    )
}

export default EffectTitlePractice