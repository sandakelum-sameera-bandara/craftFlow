

const SearchForm = () => {
    
    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        console.log("Form Submitted")
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="flex bg-white m-auto mt-5 item-center justify-center rounded-full w-200">
                <input 
                    type="text"
                    placeholder="Enter product name..."
                    className="bg-slate-100 justify-center px-5 py-2 mx-3 my-2.5 rounded-full w-[98%]" 
                />
                <button 
                    type="submit"
                    className="px-5 py-2 rounded-full mx-3 my-2.5 bg-blue-400 transition hover:bg-blue-500 text-slate-800 hover:text-slate-950"
                >
                    Search
                </button>

            </div>

        </form>
  )
}

export default SearchForm