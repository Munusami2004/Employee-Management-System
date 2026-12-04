
function SearchBar({ setSearchValue, onSearch }) {

    let handleSubmit = (e) => {

        e.preventDefault();

        onSearch();
    };

    return (
        <>
            <form onSubmit={handleSubmit}>

                <input type="text" onChange={(e) => setSearchValue(e.target.value)} placeholder="Enter Employee Name"></input>
                <button type="submit">Search</button>

            </form>
        </>
    );
}

export default SearchBar;
