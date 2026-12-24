import { useState, useEffect } from 'react';

const WindowSizePractice = () => {

    const [width, setWidth] = useState(0)


    
    useEffect(() => {
        function handleResize(){
            setWidth(() => {
                return window.innerWidth
            })
        }
        window.addEventListener("resize", handleResize);

        return() => {
            window.removeEventListener("resize", handleResize);
        }
    }, [])

    return (
        <p className='flex justify-center mt-5'>
            Window width: {width}
        </p>
    )
}

export default WindowSizePractice