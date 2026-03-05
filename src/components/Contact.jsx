


function ContactList({contacts,search,deleteContact,setShowEdit,setShowView,setSelected}){
    
    const filtered=contacts.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );


    return(
        <div className="contact">
        { filtered.map(contact=>
                <div key={contact.id}> 
                        <p>{contact.name}</p>
                        <p>{contact.mobile}</p>


                        <button onClick={()=>{
                            setSelected(contact)
                            setShowView(true)
                        }}>👁️</button>

                        <button onClick={()=>{
                            deleteContact(contact.id)} 
                        }>🗑️</button>

                        <button onClick={()=>{
                            setSelected(contact)
                            setShowEdit(true)
                        }}>✏️</button>
                    </div>
            )
        }
        </div>

    );
}

export default ContactList;