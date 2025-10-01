import Spinner from "../Spinner";
import { Link } from "react-router";
import { useContext } from "react";
import { ContactContext } from "../../context/contactContext";

const AddContact = () => {
  const {loading , newContact , onContactChange , groups , createContact}=useContext(ContactContext)

    return (
        <>
            {loading ? <Spinner/> : 
            (<>
            <section className="p-3">
                <img src={require("../../assets/man-taking-note.png")}
                height="400px"
                style={{
                position: "absolute",
                zIndex: "-1",
                top: "130px",
                left: "100px",
                opacity: "50%",
              }}
                />
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <p
                            className="h4 fw-bold text-center"
                            style={{ color: "green" }}
                        >
                        Create new contact
                            </p>
                        </div>
                    </div>
                </div>
                <hr style={{ backgroundColor: "green" }} />
              <div className="row mt-5">
                <div className="col-md-4">
                  <form on onSubmit={createContact}>
                    <div className="mb-2 ">
                      <input
                        name="Fullname"
                        type="text"
                        value={newContact.fullname}
                        onChange={onContactChange}
                        className="form-control"
                        placeholder="Fullname"
                        required={true}
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        name="Photo"
                        type="text"
                        value={newContact.Photo}
                        onChange={onContactChange}
                        className="form-control"
                        placeholder="Image adress"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        name="mobile"
                        type="number"
                        value={newContact.mobile}
                        onChange={onContactChange}
                        className="form-control"
                        placeholder="Phone number"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="email"
                        name="email"
                        value={newContact.email}
                        onChange={onContactChange}
                        className="form-control"
                        placeholder="Email adress"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        name="job"
                        value={newContact.job}
                        onChange={onContactChange}
                        className="form-control"
                        required={true}
                        placeholder="Job"
                      />
                    </div>
                    <div className="mb-2">
                      <select
                        name="group"
                        value={newContact.group}
                        onChange={onContactChange}
                        required={true}
                        className="form-control"
                      >
                        <option value="">Choose the group</option>
                        {groups.length>0 && groups.map((group)=>(
                            <option key={group.id} value={group.id}>
                                {group.name}
                            </option>
                        ))}
                      </select>
                    </div>
                    <div className="mx-2">
                      <input
                        type="submit"
                        className="btn"
                        style={{ backgroundColor: "green" }}
                        value=" Create contact"
                      />
                      <Link
                        to={"/contacts"}
                        className="btn mx-2"
                        style={{ backgroundColor: "grey" }}
                      >
                        refuse
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </section>
            </>)
            }

        </>
    )
}
export default AddContact;