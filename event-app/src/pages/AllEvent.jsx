import React, { useEffect , useState } from 'react'
import eventService from '../services/eventService'
import EventCard from '../components/EventCard';
import { useNavigate } from 'react-router';

const AllEvent = () => {

    const [events, setEvents] = useState([]);
    const [count, setCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate=useNavigate()
    
    const getMyEvents=async()=>{
        setLoading(true)

        try{

            const events=await eventService.getMyEvents()

            setEvents(events.events)

            console.log(events)

            setCount(events.events.length)

            setLoading(false)
        }
        catch(err){
            console.log(err)

            setError(err)
        }
        finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        getMyEvents()
    } , [])


   if (loading) {
    return (
      <div className="p-6 text-sm text-gray-500">
        Loading events...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-sm text-red-600">
        {error}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="p-6 text-sm text-gray-500">
        No events found.
      </div>
    );
  }

  return (
    <section className="w-full p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          All Events <span className="text-sm font-normal text-gray-500">({count})</span>
        </h2>
      </div>

      {/* Horizontal row on larger screens, vertical stack on mobile */}
      <div className="flex flex-col md:flex-row md:flex-wrap gap-6">
        {events.map((item) => {
          const cardEvent = {
            name: item.name,
            banner: item.banner,
            category: item.category,
            startDate: item.startDate || item.date,
            endDate: item.endDate || item.date,
            organizer: item.organizerName || item.organizer,
          };

          return (
            <div key={item._id} 
            className="shrink-0"
            >
              <EventCard 
              event={cardEvent} 
              onClick={()=>navigate(`/test-landing/${item.slug}`)} 
              />
              
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AllEvent;
