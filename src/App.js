import './App.css';
import { useState, useEffect } from 'react';
import { AddContact, EditContact, ViewContact, Contact, Contacts, Navbar, Spinner, SearchBar, Dropdown, Home, Addnew, } from './components';
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';
import { getAllContacts, getAllgroups, createContact, deleteContact } from './services/contactService';
import { confirmAlert } from 'react-confirm-alert';

function App() {
  const [getContact, setContact] = useState([]);
  const [getFilteredContacts, setFilteredContacts]=useState([]);
  const [loading, setLoading] = useState(false);
  const [getGroup, setGroup] = useState([]);
  const [forceRender, setForceRender] = useState(false);
  const navigate = useNavigate();
  const [getNewContact, setNewContact] = useState({
    Fullname: "",
    mobile: "",
    email: "",
    Photo: "",
    job: "",
    group: ""
  })
  const [query , setQueriy]=useState({text: ""});

  useEffect(() => {
    const fetchApp = async () => {
      try {
        setLoading(true);

        const { data: contactData } = await getAllContacts();
        const { data: groupData } = await getAllgroups();

        setContact(contactData);
        setFilteredContacts(contactData);
        setGroup(groupData);

        setLoading(false)
      } catch (err) {
        alert("Finding contacts failed!")
        setLoading(false);
      }
    }
    fetchApp();
  }, [])

  useEffect(() => {
    const fetchApp = async () => {
      try {
        setLoading(true);

        const { data: contactData } = await getAllContacts();
        setContact(contactData);

        setLoading(false)
      } catch (err) {
        alert("Force rendering failed!")
        setLoading(false);
      }
    }
    fetchApp();
  }, [forceRender])

  const createContactForm = async (event) => {
    event.preventDefault();
    try {
      const { status } = await createContact(getNewContact);

      if (status === 201) {
        setNewContact({});
        setForceRender(!forceRender);
        navigate("/contacts")
      }
    } catch (err) {
      alert("Failed to create contact, please try again.")
    }
  }

  const setContactInfo = (event) => {
    setNewContact({
      ...getNewContact,
      [event.target.name]: event.target.value
    });
  }

  const confirm = (contactId, contactFullname) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className='custom-ui' style={{
            border: `1px solide ${"darkgreen"}`,
            borderRadius: "1em"
          }}
          >
            <h1 color='yellow'>Delete contact</h1>
            <p color='red'>?You want to delete {contactFullname}</p>
            <button onClick={onClose} className='btn' style={{ color: "grey" }}>No</button>
            <button
              className='btn mx-2'
              onClick={() => {
                removeContact(contactId);
                onClose();
              }}
              style={{ background: "green" }}
            >
              !Yes, Delete it
            </button>
          </div>
        );
      }
    });
  }

  const removeContact = async (contactId) => {
    try {
      setLoading(true);
      const response = await deleteContact(contactId);
      if (response) {
        const { data: contactData } = await getAllContacts();
        setContact(contactData);
        setLoading(false);
      }
    } catch (err) {
      alert("Failed to delete contact.")
    }
  }

  const contactSearch=(event)=>{
    setQueriy({...query, text: event.target.value});
    const allContacts= getContact.filter((contact)=>{
      return contact.Fullname.toLowerCase().includes(event.target.value.toLowerCase());
    });
    setFilteredContacts(allContacts);
  };

  return (
    <div className="App">
      <Navbar query={query} search={contactSearch}/>
      <Routes>
        <Route path='/' element={<Navigate to="/contacts" />} />
        <Route path='/contacts' element={<Contacts contacts={getFilteredContacts} loading={loading} confirmDelete={confirm}/>} />
        <Route path='/contacts/add' element={<AddContact contact={getNewContact} loading={loading} createContactForm={createContactForm} setContactInfo={setContactInfo} groups={getGroup} />} />
        <Route path='/contacts/:contactId' element={<ViewContact />} />
        <Route path='/contacts/edit/:contactId' element={<EditContact forceRender={forceRender} setForceRender={setForceRender} />} />
      </Routes>
    </div>
  );
}

export default App;
