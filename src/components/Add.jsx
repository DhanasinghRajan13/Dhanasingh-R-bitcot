import { useState } from "react";

function AddContact({ contacts, setContacts, setShowAdd }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    if (!form.name || !form.mobile || !form.email || !form.address) {
      alert("All Fields required");
      return;
    }

    const newContact = {
      id: Date.now(),
      ...form,
    };
    setContacts([...contacts, newContact]);


    setForm({
      name: "",
      mobile: "",
      email: "",
      address: "",
    });


    setShowAdd(false);
  };

  return (
    <div>
      <h3>Add Contact</h3>

      <input name="name" placeholder="name" onChange={handleChange} />
      <input name="email" placeholder="email" onChange={handleChange} />
      <input name="mobile" placeholder="phone" onChange={handleChange} />
      <input name="address" placeholder="address" onChange={handleChange} />

      <button onClick={submit}>Submit</button>
      <button
        onClick={() => {
          setShowAdd(false);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default AddContact;
