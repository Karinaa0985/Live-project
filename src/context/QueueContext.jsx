import React, { createContext, useContext, useEffect, useState } from 'react'
import * as FB from '../utils/FakeBackend'

const QueueContext = createContext()

export function QueueProvider({ children }){
  const [tickets, setTickets] = useState([])

  useEffect(()=>{
    const unsub = FB.subscribe(setTickets)
    return ()=>unsub()
  },[])

  const actions = {
    createTicket: FB.createTicket,
    callTicket: FB.callTicket,
    startService: FB.startService,
    completeTicket: FB.completeTicket,
    resetQueue: FB.resetQueue
  }

  return (
    <QueueContext.Provider value={{ tickets, ...actions }}>
      {children}
    </QueueContext.Provider>
  )
}

export function useQueue(){ return useContext(QueueContext) }