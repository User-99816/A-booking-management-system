import { useEffect, useState } from "react";
import "./Guests.css";
import Sidebar from "./Sidebar"

function Guests(){
    {/*THE STATER FUNCTIONS */}

    const [results , setResults] = useState([]);
    const [showInput , setShowInput] = useState(false);
    const [search , setSearch] = useState("");
    const [showVisibility , setShowVisibility] = useState(false);
    const [selectedGuest , setSelectedGuest] = useState(null);
    const [focused , setFocused] = useState(false);
    const [message , setMessage] = useState("");
    const [error , setError] = useState("");
    const [loading , setLoading] = useState(false);
    const [editForm , setEditForm] = useState({
        name:"",
        room:"",
        type:"",
        price:"",
        status:""
    })

    const[saveChanges , setSaveChanges] = useState("");


    {/*THE OVERALL FUNCTIONS THAT RUNS THE OPERATIONS */}

    function handleShowInput(){
        setShowInput(!showInput);
        setShowVisibility(!showVisibility)
    }

    function selectGuest(guest){
        setSelectedGuest(guest)
        setEditForm({
            name:guest.name,
            room:guest.room,
            type:guest.type,
            price:guest.price,
            status:guest.status
        })
        setSearch(guest.name)
        setResults([])
    }

    {/*The function that handles the onchange parameter on the edit form input fields */}

    function handleEditChange(event){
        const {name , value} = event.target;

        setEditForm(previous => ({
            ...previous ,
            [name]:value
        }))
    }

    {/*THE EFFECT THAT BRINGS ALL OVER THE SEARCH */}

    useEffect(() => {
       if(search.trim() === "" ||selectedGuest){
        setLoading(false);
        setResults([]);
        setMessage("");
        return;
       }

       const controller = new AbortController();
       async function getEdits(){

       try{
        setLoading(!loading)
        const response = await fetch(`http://127.0.0.1:8000/guests?search=${encodeURIComponent(search)}`,
        {signal:controller.signal}
    );

        if(!response.ok){
            throw new Error("Could not find the guests");
        }

        const data = await response.json();

        setResults(
            Array.isArray(data.message)?data.message:[]
        )
       }catch(error){
           if(error.name !== "AbortError"){
            setError("Could not fetch guests try again")
            setResults([])
            console.log(error)
           }
               
               
       }finally{
        setLoading(false);
       }
    }
    getEdits();

       return () => controller.abort();
    },[search , selectedGuest])

    {/*The function that handles the save changes after saving */}

    async function handleSaveOptions(event){
        event.preventDefault();

        if(!selectedGuest){
            return;
        }

       const updatedBooking = {
        name:editForm.name,
        room:editForm.room,
        type:editForm.type,
        price:editForm.price,
        status:editForm.status
       }

       if(
        updatedBooking.name.trim() === "" ||
        updatedBooking.room === "" ||
        updatedBooking.type.trim() === "" ||
        updatedBooking.price === "" ||
        updatedBooking.status.trim() === "" ||
        !Number.isFinite(updatedBooking.room) ||
        !Number.isInteger(updatedBooking.price) ||
        updatedBooking.price < 0
       ){
        setSaveChanges("Please enter valid guest details");
        return;
       }
        try{
            setError("");
            setLoading(true);
            setSaveChanges("");
            const response = await fetch(`http://127.0.0.1:8000/bookings/${selectedGuest.room}`,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(updatedBooking)
            });

             const data = await response.json();

            if(!response.ok){
                throw new Error(
                    data.detail || "Couldn't update booking"
                )
               
                
            }

           

            setSelectedGuest(data.booking);

            setEditForm({
                name:data.booking.name,
                room:data.booking.room,
                type:data.booking.type,
                price:data.booking.price,
                status:data.booking.status
            })
            setSearch(data.booking.name)
            setSaveChanges("Guest details updated successfully");



        }catch(error){
            console.log(error.message)
            setSaveChanges(error.message || "Could not save changes")
        }finally{
            setLoading(false)
            setSaveChanges("Your request has been processed")
            setEditForm({
                name:"",
                price:"",
                type:"",
                room:"",
                status:""
            })
        }
    }

    function handleCancelEdit(){
        setSelectedGuest(null);
        setSearch("");
        setResults([]);
        setSaveChanges("")
    }

    {/*the return function that undergoes after endorsement of the upper functions */}
    return(
        <div className="guestDashboard">
            {/*the sidebar display */}
           <Sidebar />

           {/*the contents in the guest dashboard */}
           <div id="guest-content">
            <h1>Edit your guest details below</h1>
            <a  onClick={handleShowInput} className="editLink">{showVisibility ? "Hide":"Show"} Edit</a>
           </div>

           {/*the input display after click appears */}

           {showInput && (
            <div>
                <input 
                type="text"
                placeholder="Search for the guest name............"
                value={search}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChange={(e) => {setSearch(e.target.value); setSelectedGuest(null);}}
                style={{
                    width:"550px",
                    height:"50px",
                    marginTop:"30px",
                    borderRadius:"30px",
                    fontSize:"22px",
                    border:focused ? "1px solid blue" : "1px solid grey",
                    display:"flex",
                    textAlign:"left"
                }}
                />
            </div>
           )}

           {/* The guests displayed after searching (the code that defines IT) */}

           {search.trim() !== "" && !selectedGuest && results.length > 0 && (
            <div className="edit-results">
                {results.map((guest , index) => (
                    <div className="edit-items"
                    key={`${guest.name}-${guest.room}-${index}`}
                    onClick={() => selectGuest(guest)}
                    >
                          <span>{guest.name}</span>
                          <small>
                            Room{guest.room}
                          </small>
                    </div>
                ))}
            </div>
           ) }

           {loading && (
            <p className="search-message">Searching Guests....</p>
           )}

           {selectedGuest && (
            <form onSubmit={handleSaveOptions} className="guest-form">
                 <h2>Edit Guest Details</h2>

                 <label>Guest Name</label>
                 <input 
                 type="text"
                 name="name"
                 value={editForm.name}
                 onChange={handleEditChange}
                 />

                 <label>Room Number</label>
                 <input 
                 type="number"
                 name="room"
                 value={Number(editForm.room)}
                 onChange={handleEditChange}
                 />

                 <label>Type of Room</label>
                 <input 
                 type="text"
                 name="type"
                 value={editForm.type}
                 onChange={handleEditChange}
                 />

                 <label>Price of the room</label>
                 <input
                 type="number"
                 name="price"
                 value={Number(editForm.price)}
                 onChange={handleEditChange}
                  />

                  <label>Status of the room</label>
                  <select id="selectDropDown"
                  name="status"
                  value={editForm.status}
                  onChange={handleEditChange}
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>

                   <div id="formButtons"> 
                    <button type="submit" className="save-btn">Save</button>
                    <button onClick={handleCancelEdit} type="button" className="cdel-btn">Cancel</button>
                   </div>

                   <p className="alertSuccess">{saveChanges}</p>
            </form>
           )}


        </div>
    )
}
export default Guests;