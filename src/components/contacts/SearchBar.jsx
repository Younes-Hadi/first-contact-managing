const SearchBar =({query , search})=>{
    return(
    <div className="mx-5">
        <form className="d-flex" role="search">
        <input value={query.text} onChange={search} className="form-control me-2" type="search" placeholder="Search for your contact" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit"><i className="fa fa-search"></i></button>
        </form>
    </div>
    )
}
export default SearchBar;