import Sidebar from "./Sidebar";
import "./App.css"
import { useState } from "react";
import { useEffect } from "react";
import KPICard from "./components/KPICard";
function App(){
  {/* The state functions */}
  const [stats , setStats] = useState({});
  const [loading , setLoading] = useState(true);
  const [search , setSearch] = useState("");
  const [focused , setFocused] = useState(false);
  const [message , setMessage] = useState("Searching ..........");
  const [results , setResults] = useState([]);
  const [selectedGuest , setSelectedGuest] = useState(null);

  useEffect(() => {
    async function getStats(){
      try{
        const response = await fetch("http://127.0.0.1:8000/stats");

        const data = await response.json();

        if(!response.ok){
          throw new Error("Failed to retrieve information")
        }

        setStats(data);
      }catch(error){
        console.log(error);
      }finally{
        setLoading(false);
      }
    }
    getStats();
  },[])

  useEffect(() => {
    if(search.trim() === "" || selectedGuest){
      setMessage("");
      setResults([]);
      return
    }
      async function getSearch(){
        try{
          setLoading(true);
          const response = await fetch(`http://127.0.0.1:8000/guests?search=${encodeURIComponent(search)}`);

          const data = await response.json();

          if(!response.ok){
            throw new Error("Could not fetch guests")
          }

          setResults(data.message);
        }catch(error){
          console.log(error)
        }finally{
          setLoading(false);
        }
      }
      getSearch();
  },[search]);

  function selectGuest(guest){
    setSearch(guest.name);
    setSelectedGuest(guest);
    setResults([]);
  }

  function clearSearch(){
    setSearch("");
    setResults([]);
    setSelectedGuest(null);
  }

  return(
    <div className="dashboard">
    <Sidebar />

    <main>
        <h2>Hotel Management Dashboard</h2>

        <div>
          <input 
          type="search"
          placeholder="Search guest by name or room"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          value={search}
          style={{
            width:"550px",
            height:"55px",
            fontSize:"18px",
            padding:"16px",
            borderRadius:"50px",
            outline:"none",
            border: focused ? "1px solid blue" :"1px solid #d1d5db",
            transition:"0.3s"
          }}
          onChange={(e) => {setSearch(e.target.value); setSelectedGuest(null)}}
          />

         
        </div>

        {selectedGuest && (
          <div className="guest-details">
            <h2>Guest Booking Details</h2>

            <p>Name: {selectedGuest.name}</p>
            <p>Room Number: {selectedGuest.room}</p>
             <p>Type of Room : {selectedGuest.type}</p>
              <p>Price : {selectedGuest.price}</p>
               <p>Status: {selectedGuest.status}</p>

               <a onClick={clearSearch}>Clear selection</a>
          </div>
        )}
         
        

        {search.trim() !== "" && results.length > 0 && (
          <div className="search-results">
            {results.map((guest , index) => (
              <div className="search-item" key={index} onClick={() => selectGuest(guest)}>
                   {guest.name}
              </div>
            ))}
          </div>
        )}

         {/*THE FOUR KPI CARDS*/}
        <KPICard 
        title="Total Bookings"
        value={stats.total_bookings}
        />

        <KPICard 
        title="Total Guests"
        value={stats.total_guests}
        />

        <KPICard
        title="Availabe Rooms"
        value={stats.available_rooms}
        />

        <KPICard 
        title="Total Revenue"
        value={stats.total_revenue}
        />
        </main>
    </div>
  )
}
export default App;

