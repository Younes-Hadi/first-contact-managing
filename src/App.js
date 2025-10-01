import './App.css';
import { useState, useEffect } from 'react';
import { AddContact, EditContact, ViewContact, Contact, Contacts, Navbar, Spinner, SearchBar, Dropdown, Home, Addnew, } from './components';
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';
import { getAllContacts, getAllgroups, createContact, deleteContact, updateContact } from './services/contactService';
import { confirmAlert } from 'react-confirm-alert';

import { ContactContext } from './context/contactContext';

function App() {
  const [getContact, setContact] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [groups, setGroup] = useState([]);
  const navigate = useNavigate();
  const [newContact, setNewContact] = useState({});
  const [contactQuery, setContactQuery] = useState({ text: "" });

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

  const createContactForm = async (event) => {
    event.preventDefault();
    try {
      const { status } = await createContact(newContact);

      if (status === 201) {
        setNewContact({});
        const pageReload = () => {
          window.location.reload();
        }
        navigate("/contacts");
        pageReload();
      }
    } catch (err) {
      alert("Failed to create contact, please try again.")
    }
  }

  const onContactChange = (event) => {
    setNewContact({
      ...newContact,
      [event.target.name]: event.target.value
    });
  }

  const confirmDelete = (contactId, contactFullname) => {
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
        const pageReload = () => {
          window.location.reload();
        }
        pageReload();
      }
    } catch (err) {
      alert("Failed to delete contact.")
    }
  }

  const contactSearch = (event) => {
    setContactQuery({ ...contactQuery, text: event.target.value });
    const allContacts = getContact.filter((contact) => {
      return contact.Fullname.toLowerCase().includes(event.target.value.toLowerCase());
    });
    setFilteredContacts(allContacts);
  };

  return (
    <ContactContext.Provider value={{
      loading: loading,
      setLoading: setLoading,
      getContact: getContact,
      newContact: newContact,
      setNewContact: setNewContact,
      contactQuery,
      getContact: getContact,
      filteredContact: filteredContacts,
      groups: groups,
      onContactChange,
      deleteContact: confirmDelete,
      createContact: createContactForm,
      contactSearch
    }}>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path='/' element={<Navigate to="/contacts" />} />
          <Route path='/contacts' element={<Contacts />} />
          <Route path='/contacts/add' element={<AddContact />} />
          <Route path='/contacts/:contactId' element={<ViewContact />} />
          <Route path='/contacts/edit/:contactId' element={<EditContact />} />
        </Routes>
      </div>
    </ContactContext.Provider>
  );
}

export default App;
