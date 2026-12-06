import "./Sidebar.css";
import { useNavigate } from "react-router-dom";


function Sidebar(){
    const navigate = useNavigate();
    return(
        <aside className="sidebar">
            <h2>NYXA BOOKING</h2>

            <nav>
                <a onClick={() => navigate("/dashboard")}>Dashboard</a>
                <a onClick={() => navigate("/bookings")}>Bookings</a>
                <a onClick={() => navigate("/room")}>Rooms</a>
                <a onClick={() => navigate("/guests")}>Guests</a>
                <a href="#">Settings</a>
            </nav>
        </aside>
    )
}
export default Sidebar;