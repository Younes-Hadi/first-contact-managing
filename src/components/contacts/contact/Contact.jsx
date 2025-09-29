import { Link } from "react-router";

const Contact=({contact , confirmDelete})=>{
    return(
                    <div className="col-md-6">
                        <div className="card my-2" style={{background:"#5F8575"}}>
                            <div className="card-body">
                                <div className="row align-items-center d-flex justify-content-around">
                                    <div className="col-md-4 col-sm-4">
                                        <img src={contact.Photo || "https://placehold.co/200"} alt={contact.Fullname} style={{border: `1px solid green`}} className="img-fluid rounded"/>
                                    </div>
                                    <div className="col-md-7 col-sm-7 col-lg-7">
                                        <ul className="list-group">
                                            <li className="list-group-item list-group-item-dark">
                                                FirstName and LastName:{""}
                                                <span className="fw-bold">
                                                    {contact.Fullname}
                                                </span>
                                            </li>
                                            <li className="list-group-item list-group-item-dark">
                                                Phone number:{""}
                                                <span className="fw-bold">
                                                    {contact.mobile || "09---------"}
                                                </span>
                                            </li>
                                            <li className="list-group-item list-group-item-dark">
                                                Email address:{""}
                                                <span className="fw-bold">
                                                    {contact.email || "-----@gmail.com"}
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-1 col-sm-1 d-flesx flex-column align-items-center">
                                        <Link to={`/contacts/${contact.id}`} className="btn my-1" style={{backgroundColor:"orange"}}><i className="fa fa-eye"></i></Link>
                                        <Link to={`/contacts/edit/${contact.id}`} className="btn my-1" style={{backgroundColor:"green"}}><i className="fa fa-pencil"></i></Link>
                                        <button onClick={confirmDelete} className="btn my-1" style={{backgroundColor:"red"}}><i className="fa fa-trash"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

)}
export default Contact;