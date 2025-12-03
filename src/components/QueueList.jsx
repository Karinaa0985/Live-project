import React from 'react'

export default function QueueList({ tickets }){
  return (
    <div className="w-full max-w-xl mx-auto mt-6">
      <h3 className="text-lg font-semibold mb-2">Next</h3>
      <div className="grid grid-cols-1 gap-2">
        {tickets.slice(0,5).map(t => (
          <div key={t.id} className={`p-4 rounded-lg flex justify-between items-center ${t.status==='called'?'bg-yellow-100':'bg-white'}`}>
            <div>
              <div className="text-xl font-bold">{t.token}</div>
              <div className="text-sm text-gray-600">{t.patient_name}</div>
            </div>
            <div className="text-sm">{t.status}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
