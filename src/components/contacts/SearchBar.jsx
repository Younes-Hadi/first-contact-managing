import { useContext } from "react"; 
import { ContactContext } from "../../context/contactContext";

const SearchBar =()=>{
    const {contactQuery , contactSearch}=useContext(ContactContext);

    return(
    <div className="mx-5">
        <form className="d-flex" role="search">
        <input value={contactQuery.text} onChange={contactSearch} className="form-control me-2" type="search" placeholder="Search for your contact" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit"><i className="fa fa-search"></i></button>
        </form>
    </div>
    )
}
export default SearchBar;