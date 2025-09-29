import { useState, useEffect } from "react";

import { Link, useParams , useNavigate} from "react-router-dom";

import { getContact, getAllgroups, updateContact } from "../../services/contactService";
import  Spinner  from "../Spinner";

const EditContact =({forceRender, setForceRender})=>{
    
  const { contactId } = useParams();
  const navigate=useNavigate();
  const [state, setState] = useState({

    loading: false,
    contact: {
    Fullname: "",
    mobile: "",
    email: "",
    Photo: "",
    job: "",
    group: ""
    },
    groups: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState({ ...state, loading: true });
        const { data: contactData } = await getContact(contactId);
        const { data: groupData } = await getAllgroups();

        setState({
          ...state,
          loading: false,
          contact: contactData,
          groups: groupData,
        });
      } catch (err) {
        alert("Loading contact info failed");
        setState({ ...state, loading: false });
      }
    };

    fetchData();
  }, []);

  const setContactInfo=(event)=>{
    setState({
        ...state,
        contact:{
            ...state.contact,
            [event.target.name]: [event.target.value],
        },
    });
  };

  const submitForm= async (event)=>{
    event.preventDefault();
    try{
        setState({...state, loading: true});
        const {data} =await updateContact(state.contact, contactId);
        setState({...state, loading:false});
        if(data){
          setForceRender=(!forceRender);
            navigate("/contacts");
        }
    }catch(err){
        alert("Failed to submit your information.");
        setState({ ...state, loading:false});
    }
  };

  const { loading, contact, groups } = state;

  return (
    <>
            {loading ? <Spinner/> : 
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
                        onChange={setContactInfo}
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
                        onChange={setContactInfo}
                        className="form-control"
                        placeholder="Image adress"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        name="mobile"
                        type="number"
                        value={contact.mobile}
                        onChange={setContactInfo}
                        className="form-control"
                        placeholder="Phone number"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="email"
                        name="email"
                        value={contact.email}
                        onChange={setContactInfo}
                        className="form-control"
                        placeholder="Email adress"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        name="job"
                        value={contact.job}
                        onChange={setContactInfo}
                        className="form-control"
                        required={true}
                        placeholder="Job"
                      />
                    </div>
                    <div className="mb-2">
                      <select
                        name="group"
                        value={contact.group}
                        onChange={setContactInfo}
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