import { useState } from 'react';

const VisibilityExample = () => {

    const [isVisible, setIsVisible] = useState(false);
   
    return (
        <div className='flex flex-col items-center justify-center'>
            <button
                onClick = {() => setIsVisible(previous => !previous)}
                className="bg-amber-600 rounded-full px-4 py-1 m-4 "
            >
                Toggle message
            </button>

            {isVisible && (
                <p className='text-2xl font-bold text-blue-950'>
                    Welcome to CraftFlow!
                </p>
            )}
        </div>
    )
}

export default VisibilityExample