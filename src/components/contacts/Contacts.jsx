import Contact from "./contact/Contact";
import Spinner from '../Spinner';
import { Link } from "react-router";
import { useContext } from "react";
import { ContactContext } from "../../context/contactContext";

const Contacts = () => {
    const {filteredContact , loading , deleteContact}=useContext(ContactContext)

    return (
        <>
            <section className="container ">
                <div className="grid">
                    <div className="row">
                        <div className="col">
                            <p className="h3">
                                <Link to={"/contacts/add"} style={{ backgroundColor: "Hotpink", textDecoration: "none", color: "black", padding: "0.2rem" }} className="rounded align-item-center">Add new contact<i className="	fa fa-plus mx-2"></i></Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {
                loading ? <Spinner /> : (
                    <section className="container">
                        <div className="row">
                            {
                                filteredContact.length > 0 ? filteredContact.map((c) => (
                                    <Contact key={c.id} contact={c} deleteContact={() => deleteContact(c.id, c.Fullname)}
                                        contacts={c}
                                    />
                                )) :
                                    (
                                        <div className="text-center py-5 rounded" style={{ backgroundColor: "#8AFF8A" }}>
                                            <p className="h3" style={{ color: "black" }}>
                                                The contact hasn't found...
                                            </p>
                                            <img src={require("../../assets/no-found.gif")} alt="Hasn't found" className="w-25" />
                                        </div>
                                    )
                            }
                        </div>
                    </section>
                )
            }

        </>
    )
}

export default Contacts;