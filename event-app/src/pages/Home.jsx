import React from 'react'
import StatCard from '../components/StatCards';
import { Calendar,  History , Plus , Radio , Users , Clock , CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router';

const registrationStats = [
    {
      id: 1,
      text: 'Total Registrations',
      number: 20,
      description: 'All submitted applications',
      icon: Users,
    },
    {
      id: 2,
      text: 'Pending',
      number: 8,
      description: 'Awaiting review',
      icon: Clock,
    },
    {
      id: 3,
      text: 'Accepted',
      number: 12,
      description: 'Approved participants',
      icon: CheckCircle2,
    },
  ];

const Home = () => {

  const navigate=useNavigate()
  
  const stats = [
    {
      id: 1,
      text: 'Total Events Created',
      number: 20,
      description: 'All scheduled and completed events',
      icon: Calendar,
    },
    {
      id: 2,
      text: 'Active Events',
      number: 5,
      description: 'Currently live or upcoming',
      icon: Radio,
    },
    {
      id: 3,
      text: 'Past Events',
      number: 15,
      description: 'Successfully concluded events',
      icon: History,
    },
  ];

  return (
    <>
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            text={stat.text}
            number={stat.number}
            description={stat.description}
            icon={stat.icon}
          />
        ))}
      </div>
    </div>

    
    <div className="w-full bg-white rounded-2xl p-6  border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
          <Radio className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Create an live event now
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Start a live session immediately and share it with your organization members.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={()=>navigate('/create-event')}
        className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors cursor-pointer shrink-0"
      >
        <Plus className="h-4 w-4 mr-2" />
        Create Event
      </button>
    </div>

    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {registrationStats.map((stat) => (
          <StatCard
            key={stat.id}
            text={stat.text}
            number={stat.number}
            description={stat.description}
            icon={stat.icon}
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default Home
