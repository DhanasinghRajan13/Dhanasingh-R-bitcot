import { useState,useEffect } from 'react';
import './App.css'
import ContactList from './components/contact';
import EditContact from './components/Edit';
import SearchBar from './components/Search';
import AddContact from './components/Add';
import ContactDetails from './components/View';

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch]=useState("");

  const [showAdd,setShowAdd]=useState(false);
  const [showEdit,setShowEdit]=useState(false);
  const [showView,setShowView]=useState(false);

  const [selected,setSelected]=useState(null);
  
    useEffect(() => {
      fetch(
        "https://raw.githubusercontent.com/BitcotDev/fresher-machin-test/main/json/sample.json")
        .then((res) => res.json())
        .then((data) => setContacts(data));
      },[]);

    const deleteContact=(id)=>{
      setContacts(contacts.filter(c =>c.id !==id));
    };

  return (
    <div  className='container'>
      <h2>All Contacts</h2>
      <button onClick={()=>setShowAdd(true)}>+</button>


      <SearchBar search={search} setSearch={setSearch} />

      <ContactList 
      contacts={contacts}
      search={search}
      deleteContact={deleteContact}
      setSelected={setSelected}
      setShowEdit={setShowEdit}
      setShowView={setShowView}
      />

      {showAdd &&(
        <AddContact
        contacts={contacts}
        setContacts={setContacts}
        setShowAdd={setShowAdd}
        />
      )}


      {showEdit &&(
        <EditContact
        contacts={contacts}
        setContacts={setContacts}
        selected={selected}
        setShowEdit={setShowEdit}
        />
      )}


      {showView && (
        <ContactDetails 
        selected={selected}
        setShowView={setShowView}
        />

      )}

    </div>
    
  );
}

export default App;
