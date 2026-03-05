


function ContactDetails({selected,setShowView}){


    return(
        <div className="modal">
            <h3>Contact Details</h3>

            <p>Name:{selected.name}</p>
            <p>Email:{selected.email}</p>
            <p>Phone:{selected.mobile}</p>
            <p>Address:{selected.address}</p>


            <button onClick={()=>setShowView(false)}>Close</button>
        </div>
    );

}

export default ContactDetails;