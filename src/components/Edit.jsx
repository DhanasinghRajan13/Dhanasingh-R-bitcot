import { useState } from "react";


function EditContact({contacts,setContacts,selected,setShowEdit}){

    const [form,setForm]=useState(selected);

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    };

    const update=()=>{
        const updated=contacts.map(c =>c.id === selected.id? form:c

        );

        setContacts(updated);
        setShowEdit(false);
    };


    return(
        <div className="modal">
            <h3>Edit Contact</h3>

            <input name="name" value={form.name} onChange={handleChange} />
            <input name="email" value={form.email} onChange={handleChange} />
            <input name="phone" value={form.phone} onChange={handleChange} />
            <input name="address" value={form.address} onChange={handleChange} />



            <button  onClick={update}>Update</button>
            <button onClick={()=>setShowEdit(false)}>Cancel</button>
        </div>

    );
    

}

export default EditContact;