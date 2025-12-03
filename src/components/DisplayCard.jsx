import React from 'react'
import { motion } from 'framer-motion'

export default function DisplayCard({ token, counter }){
  return (
    <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} className="w-full h-full flex flex-col items-center justify-center">
      <div className="text-hospital-500 uppercase text-2xl font-semibold">Now Serving</div>
      <div className="mt-4 text-white bg-hospital-500 rounded-xl px-8 py-6 shadow-2xl" style={{fontSize:120}}>
        {token || '—'}
      </div>
      <div className="mt-4 text-4xl">{counter ? `Counter ${counter}` : ''}</div>
    </motion.div>
  )
}