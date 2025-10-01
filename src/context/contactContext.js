import { createContext } from "react";
import { createContact, deleteContact, getContact, updateContact } from "../services/contactService";

export const ContactContext = createContext({
    loading: false,
    setLoading: () => { },
    getContact: {},
    setContact: () => { },
    newContact: [],
    filteredContact: [],
    contactQuery: {},
    groups: [],
    onContactChange: () => { },
    deleteContact: () => { },
    updateContact: () => { },
    createContact: () => { },
    contactSearch: () => { },
});