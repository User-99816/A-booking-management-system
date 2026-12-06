from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi import FastAPI , HTTPException



class Guest(BaseModel):
    name:str

class Booking(BaseModel):
    name:str
    price:float
    type:str
    room:int
    status:str



app = FastAPI()

guests = [
    {"name":"James Wambui",
     "room":101,
     "type":"Deluxe",
     "price":8000,
     "status":"Paid"
     },
     {
         "name":"Emily Wandia",
         "room":103,
         "type":"Comfort",
         "price":6500,
         "status":"Pending"
     },
     {
         "name":"John Gura",
         "room":102,
         "type": "Luxury",
         "price":10000,
         "status":"Paid"
     },
     {
         "name":"Earl Karanja",
         "room":109,
         "type":"Deluxe",
         "price":8000,
         "status":"Pending"
     },
     {
         "name":"Siko Ratemo",
         "room":245,
         "type":"Focus Mode",
         "price":3400,
         "status":"Paid"
     },
     {
         "name":"Ronald Ouma",
         "room":147,
         "type":"Sauna",
         "price":6000,
         "status":"Pending"
     },
     {
         "name":"Jay Wasike",
         "room":134,
         "type":"Bar & Lounge",
         "price":4500,
         "status":"Paid"
     },
     {
         "name":"Adrian Razach",
         "room":110,
         "type":"Gym",
         "price":1000,
         "status":"Pending"
     },
     {
         "name":"George Kingara",
         "room":123,
         "type":"LunaTypeEra",
         "price":3000,
         "status":"Pending"
     }
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return{"message":"Welcome to nyxa backend"}



@app.get("/guests")
def search_guests(search:str):
    results = []

    for guest in guests:
        if search.lower() in guest["name"].lower():
            results.append(guest)

    return {
        "message":results
    }


@app.get("/stats")
def get_dashboard_stats():
    total_bookings = len(guests)

    total_guests = len(guests)

    available_rooms = 20 - len(guests)

    total_revenue = sum(
        guest["price"]
        for guest in guests
        if guest["status"] == "Paid"

    )

    return{
        "total_bookings":total_bookings,
        "total_guests" : total_guests,
        "available_rooms":available_rooms,
        "total_revenue":total_revenue
    }

@app.get("/bookings")
def get_bookings():
    return{
        "bookings":guests
    }

@app.post("/bookings")
def create_bookings(booking:Booking):
    new_booking = booking.model_dump()
    guests.append(new_booking)

    return {
        "message":"Booking created Successfully",
        "booking":new_booking
    }

@app.delete("/bookings/{room_number}")
def delete_booking(room_number:int):
    for guest in guests:
        if guest["room"] == room_number:
            guests.remove(guest)

        return {
                "message":"Booking was successfully deleted"
            }
    raise HTTPException(
        status_code=404,
        detail="Booking was not found"
    )

@app.put("/bookings/{room_number}")
def update_booking(room_number:str , updated_booking:Booking):
    for guest in guests:
        if guest["room"] == room_number:
            guest.update(updated_booking.model_dump())

            return {
                "message":"Booking updated successfully",
                "booking":guest
            }

    raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )
        