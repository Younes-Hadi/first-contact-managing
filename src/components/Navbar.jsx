import Home from "./contacts/Navbar-items/Home";
import SearchBar from "./contacts/SearchBar";
import Dropdown from "./contacts/Navbar-items/Dropdown";
import { useLocation } from "react-router";

 const Navbar =({query, search})=>{
  const location=useLocation();
    return(
        <div>
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow mb-3" dir="ltr">
  <div className="container-fluid">
    <a className="navbar-brand" href="#" style={{fontFamily:"monospace", fontWeight:"bolder"}}><i className="fa fa-address-book" style={{color:"green"}}></i> Contact managing <span style={{color:"Green"}}>app</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    {
      location.pathname==="/contacts" ? (
    
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <Home/>
        <Dropdown/>
      </ul>
      <SearchBar query={query} search={search}/>
    </div>) : null}
  </div>
</nav>
</div>
);
}

export default Navbar;