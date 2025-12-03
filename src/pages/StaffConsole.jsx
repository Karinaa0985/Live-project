import React, { useState } from 'react'
import { useQueue } from '../context/QueueContext'

export default function StaffConsole(){
  const { tickets, callTicket, startService, completeTicket, createTicket } = useQueue()
  const [name, setName] = useState('')

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl p-6 shadow">
        <h1 className="text-2xl font-bold mb-4">Staff Console</h1>

        <div className="mb-6 flex gap-4">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Patient name (quick add)" className="flex-1 p-3 border rounded" />
          <button onClick={()=>{ if(name.trim()){ createTicket(name.trim()); setName('') } }} className="bg-hospital-500 text-white px-4 rounded-lg">Add Ticket</button>
          <button onClick={()=>{ navigator.clipboard?.writeText(window.location.origin + '/display') }} className="px-4 border rounded">Copy Display URL</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Waiting</h2>
            <div className="space-y-2">
              {tickets.filter(t=> t.status==='waiting').map(t=> (
                <div key={t.id} className="p-3 rounded border flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold">{t.token}</div>
                    <div className="text-sm text-gray-600">{t.patient_name}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>callTicket(t.id, 1)} className="px-3 py-2 bg-yellow-400 rounded">Call to Counter 1</button>
                    <button onClick={()=>callTicket(t.id, 2)} className="px-3 py-2 bg-yellow-300 rounded">Call to Counter 2</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Called / In Service</h2>
            <div className="space-y-2">
              {tickets.filter(t=> t.status!=='waiting' && t.status!=='completed').map(t=> (
                <div key={t.id} className="p-3 rounded border flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold">{t.token} {t.counter_id?`(C${t.counter_id})`:''}</div>
                    <div className="text-sm text-gray-600">{t.patient_name}</div>
                    <div className="text-xs mt-1">Status: <span className={t.status==='in_service'?'text-green-600':'text-orange-600'}>{t.status}</span></div>
                  </div>
                  <div className="flex gap-2">
                    {t.status!=='in_service' && <button onClick={()=>startService(t.id)} className="px-3 py-2 bg-green-500 text-white rounded">Start</button>}
                    <button onClick={()=>completeTicket(t.id)} className="px-3 py-2 bg-gray-200 rounded">Complete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}