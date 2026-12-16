import { useState } from 'react'

const SearchBox = () => {

    const [searchTerm, setSearchTerm] = useState("");
    

    return (
        <>
            <div className='bg-white m-auto mt-5 item-center justify-center rounded-full w-200'>
                <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder='Search products...'
                    className='bg-slate-100 justify-center px-5 py-2 mx-2 my-2 rounded-full w-[98%]'
                />

            </div>
            <div className='mt-3 m-auto text-center'>
                <p className='m-auto'>
                    You typed: {searchTerm}
                </p>
            </div>
        </>
    )
}

export default SearchBox