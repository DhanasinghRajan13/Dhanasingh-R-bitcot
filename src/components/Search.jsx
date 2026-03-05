


function SearchBar({serach,setSearch}){

    return(
        <input 

        className="SearchBar"
        
        type="text"
        placeholder="Search contact"
        value={serach}

        onChange={(e)=>setSearch(e.target.value)}
        />
    );
}

export default SearchBar;