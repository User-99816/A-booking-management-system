import Sidebar from "./Sidebar";
import "./Rooms.css";
import { useState } from "react";
import { useEffect } from "react";

function Rooms(){

    const [showForm , setShowForm] = useState(false);
    const [guestName , setGuestName ] = useState("");
    const [roomNumber , setRoomNumber] = useState("");
    const [roomType , setRoomType] = useState("");
    const [price , setPrice] = useState("");
    const [status , setStatus] = useState("");
    const [bookings, setBookings] = useState([]);
    const [showClearance , setShowClearance] = useState(false)
    const [deleteRoom , setDeleteRoom] = useState("");

    useEffect(() => {
        async function getBookings(){
            try{
            const response = await fetch("http://127.0.0.1:8000/bookings");

            if(!response.ok){
                throw new Error("Could not retrieve bookings")
            }

            const data = await response.json();

            setBookings(data.bookings);

        }catch(error){
           console.log(error);
        }
    }
    getBookings();
    },[])


    
    function viewClick(){
        alert("Please go back to bookings via the side navigation bar");
        return
    }

    async function handleSubmit(event){
        event.preventDefault();

        const numberRoom = Number(roomNumber)
        const roomPrice = Number(price)

        if(status === "" ||
            !Number.isFinite(numberRoom) ||
            !Number.isFinite(roomPrice)||
            roomType === ""||
            guestName === ""
        ){
            alert("Please fill in all the fields");
            return
        }

        const newBooking = {
            name:guestName.trim(),
            room:numberRoom,
            type:roomType.trim(),
            price:roomPrice,
            status:status.trim(),
        }

        try{

            const response = await fetch("http://127.0.0.1:8000/bookings" , {
                method:"POST",
                headers:{
                    "Content-Type": "application/json"
                },

                body:JSON.stringify(newBooking)
            });

            if(!response.ok){
                throw new Error("Failed to register booking")
            }

            const data = await response.json();

            setBookings(previousBookings => [...previousBookings , data.booking])

        setShowForm(false);
        setGuestName("");
        setPrice("");
        setStatus("");
        setRoomNumber("");
        setRoomType("");

        alert("Booking Registered Successfully")

        }catch(error){
            console.log(error);
            alert("Could not register booking")
        }

        
    }

    function bookBtn(){
        setShowForm(!showForm);
    }

    function cancelBtn(){
        setShowForm(false);
    }

    function clearClick(){
        setShowClearance(!showClearance);
    }

    async function deleteBooking(roomNumber){
      if(!roomNumber){
        alert("Please enter a room number")
        return;
      }

      const confirmDelete = window.confirm(
        "Are you sure you want to delete this booking"
      )

      if(!confirmDelete)return;

      try{
        const response = await fetch(`http://127.0.0.1:8000/bookings/${roomNumber}`,{
            method:"DELETE"
        });

        if(!response.ok){
            throw new Error("Could not delete booking")
        }

        setBookings(previousBookings => (
            previousBookings.filter(booking => booking.room !== roomNumber )
        ));

        setDeleteRoom("")
        alert("Booking deleted successfully")
      }catch(error){
        alert(error.message);
    } 

    }
       
    
    return(
        <div id="roomPage">
            <Sidebar />

            <div className="roomHeader">
                <h1>Live Presses of the Room</h1>
                <button onClick={viewClick}>Get a view</button>
            </div>

            <div id="order-btns">
                <a onClick={bookBtn} className="book-btn">Book a room</a>
                <a onClick={clearClick} className="clear-btn">Clear the room</a>
            </div>
        {showForm && (
            <form id="booking-form" onSubmit={handleSubmit}>
                <label>Guest Name</label>
                <input 
                type="text"
                placeholder="Enter the guest name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                />

                <label>Room Number</label>
                <input
                type="number"
                placeholder="Enter the room number"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                 />

                 <label>Type of Room</label>
                 <input
                 type="text" 
                 placeholder="Enter the type of room"
                 value={roomType}
                 onChange={(e) => setRoomType(e.target.value)}
                 />

                 <label>Price of the room</label>
                 <input 
                 type="number"
                 placeholder="Enter the price of the room"
                 value={price}
                 onChange={(e) => setPrice(e.target.value)}
                 
                 />

                 <label>Status Neither paid/pending</label>
                 <input 
                 type="text"
                 placeholder="Status of the room"
                 value={status}
                 onChange={(e) => setStatus(e.target.value)}
                 />

                 <div id="formBtn">
                    <button type="submit" className="submit-btn">Submit</button>
                    <button onClick={cancelBtn} type="button" className="cancel-btn">Cancel</button>
                 </div>
            </form>
        )}

        {showClearance && (
            <div className="input-container">
                <label>Clear Bookings Below</label>
                <input 
                type="number"
                placeholder="Enter the room number"
                value={deleteRoom}
                onChange={(e) => setDeleteRoom(e.target.value)}
                />

                <button onClick={() => deleteBooking(Number(deleteRoom))}>Delete</button>
            </div>
        )}





        </div>
    )

}
export default Rooms;