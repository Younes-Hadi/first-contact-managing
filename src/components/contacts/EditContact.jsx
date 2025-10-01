import { useState, useEffect , useContext} from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ContactContext } from "../../context/contactContext";
import { getContact , updateContact } from "../../services/contactService";
import Spinner from "../Spinner";

const EditContact = () => {
  const {loading , setLoading , groups}=useContext(ContactContext)
  const { contactId } = useParams();
  const navigate = useNavigate();
  const [contact , setContact]=useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data: contactData } = await getContact(contactId);

        setLoading(false);
        setContact(contactData);
      } catch (err) {
        alert("Loading contact info failed");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const onContactChange = (event) => {
    setContact({
        ...contact,
        [event.target.name]: event.target.value
    });
  };

  const submitForm = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const { data } = await updateContact(contact, contactId);
      setLoading(false);
      if (data) {
        navigate("/contacts");
        const pageReload = () => {
          window.location.reload();
        }
        pageReload();
      }
    } catch (err) {
      alert("Failed to submit your information.");
      setLoading(false);
    }
  };

  return (
    <>
      {loading ? <Spinner /> :
        (<>
          <section className="p-3">
            <div className="container">
              <div className="row my-2">
                <div className="col text-center">
                  <p className="h4 fw-bold" style={{ color: "darkgreen" }}>
                    Edit contact
                  </p>
                </div>
              </div>
            </div>
            <hr style={{ backgroundColor: "green" }} />
            <div className="row p-2 w-75 mx-auto align-items-center"
              style={{ backgroundColor: "#44475a", borderRadius: "1em" }}>
              <div className="col-md-8">
                <form onSubmit={submitForm}>
                  <div className="mb-2 ">
                    <input
                      name="Fullname"
                      type="text"
                      value={contact.Fullname}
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
                      value={contact.Photo}
                      onChange={onContactChange}
                      className="form-control"
                      placeholder="Image adress"
                    />
                  </div>
                  <div className="mb-2">
                    <input
                      name="mobile"
                      type="number"
                      value={contact.mobile}
                      onChange={onContactChange}
                      className="form-control"
                      placeholder="Phone number"
                    />
                  </div>
                  <div className="mb-2">
                    <input
                      type="email"
                      name="email"
                      value={contact.email}
                      onChange={onContactChange}
                      className="form-control"
                      placeholder="Email adress"
                    />
                  </div>
                  <div className="mb-2">
                    <input
                      type="text"
                      name="job"
                      value={contact.job}
                      onChange={onContactChange}
                      className="form-control"
                      required={true}
                      placeholder="Job"
                    />
                  </div>
                  <div className="mb-2">
                    <select
                      name="group"
                      value={contact.group}
                      onChange={onContactChange}
                      required={true}
                      className="form-control"
                    >
                      <option value="">Choose the group</option>
                      {groups.length > 0 && groups.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-2">
                    <input
                      type="submit"
                      className="btn"
                      style={{ backgroundColor: "green" }}
                      value=" Edit contact"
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
              <div>
                <img
                  src={contact.Photo}
                  className="img-fluid rounded"
                  style={{ border: `1px solid ${"purple"}` }}
                />
              </div>
            </div>
          </section>
        </>)
      }

    </>
  );
};
export default EditContact;