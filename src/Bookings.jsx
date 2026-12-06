import Sidebar from "./Sidebar";
import {useState , useEffect} from "react";

import "./Bookings.css";
function Bookings(){
      const [bookings , setBookings] = useState([]);
      const [loading , setLoading] = useState(true);

      useEffect(() => {
        async function getGuests(){
            try{
                const response = await fetch("http://127.0.0.1:8000/bookings")
                

                if(!response.ok){
                    throw new Error("Failed to retrieve bookings")
                }

                const data = await response.json();

                setBookings(data.bookings);
            }catch(error){
                console.log(error)
            }finally{
                setLoading(false)
            }
        }
        getGuests();
      },[])

      if(loading){
        return<p>Loading Guests..........</p>;
      }

      return(
        <div className="bookings-page">
            <Sidebar />
            <div className="bookings-header">
            <h2>Bookings Management</h2>
            <p>Total Bookings: {bookings.length}</p>
            </div>

            {bookings.map((booking) => (
                <table className="booking-table-section">
                    <thead>
                        <tr>
                            <th>Guest Name</th>
                            <th>Room</th>
                            <th>Room Type</th>
                            <th>Price</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>{booking.name}</td>
                            <td>{booking.room}</td>
                            <td>{booking.type}</td>
                            <td>{booking.price}</td>
                            <td>{booking.status}</td>
                        </tr>
                    </tbody>
                </table>
            ))}
        </div>
      )
}
export default Bookings;