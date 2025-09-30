import { createContext } from "react";
import { getContact } from "../services/contactService";

export const ContactContext=  createContext({
    loading: false, 
    setLoading: () =>{},
    getContact: {},
    setContact: () => {},
    contact: [],
    filteredContact: [],
    contactQuery
})