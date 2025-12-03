let _queue = [
{ id: 26, token: 'A026', patient_name: 'Pushpa Bai', status: 'waiting' },
{ id: 27, token: 'A027', patient_name: 'Narayan Singh', status: 'waiting' },
{ id: 28, token: 'A028', patient_name: 'Harish Meena', status: 'waiting' },
{ id: 29, token: 'A029', patient_name: 'Kailash Nagar', status: 'waiting' },
{ id: 30, token: 'A030', patient_name: 'Lakshmi Bai', status: 'waiting' },
{ id: 31, token: 'A031', patient_name: 'Ritu Sharma', status: 'waiting' },
{ id: 32, token: 'A032', patient_name: 'Vijay Chauhan', status: 'waiting' },
{ id: 33, token: 'A033', patient_name: 'Shivam Kori', status: 'waiting' },
{ id: 34, token: 'A034', patient_name: 'Manoj Bhatt', status: 'waiting' },
{ id: 35, token: 'A035', patient_name: 'Pooja Jain', status: 'waiting' },
{ id: 36, token: 'A036', patient_name: 'Rahima Bano', status: 'waiting' },
{ id: 37, token: 'A037', patient_name: 'Karan Soni', status: 'waiting' },
{ id: 38, token: 'A038', patient_name: 'Chanchal Sahu', status: 'waiting' },
{ id: 39, token: 'A039', patient_name: 'Farhan Ali', status: 'waiting' },
{ id: 40, token: 'A040', patient_name: 'Mahima Patel', status: 'waiting' },
{ id: 41, token: 'A041', patient_name: 'Aman Sahu', status: 'waiting' },
{ id: 42, token: 'A042', patient_name: 'Sarita Kushwah', status: 'waiting' },
{ id: 43, token: 'A043', patient_name: 'Rakesh Gujjar', status: 'waiting' },
{ id: 44, token: 'A044', patient_name: 'Tara Bai', status: 'waiting' },
{ id: 45, token: 'A045', patient_name: 'Jaya Sharma', status: 'waiting' },
{ id: 46, token: 'A046', patient_name: 'Irfan Sheikh', status: 'waiting' },
{ id: 47, token: 'A047', patient_name: 'Badri Prasad', status: 'waiting' },
{ id: 48, token: 'A048', patient_name: 'Gopal Ahirwar', status: 'waiting' },
{ id: 49, token: 'A049', patient_name: 'Sumit Rajput', status: 'waiting' },
{ id: 50, token: 'A050', patient_name: 'Ranjana Tiwari', status: 'waiting' }
]

const listeners = new Set()

export function subscribe(cb){
  listeners.add(cb)
  cb(_queue)
  return ()=> listeners.delete(cb)
}

function broadcast(){
  for(const cb of listeners) cb(_queue)
}

export function createTicket(name){
  const id = _queue.length ? Math.max(..._queue.map(t=>t.id))+1 : 1
  const token = `A${String(id).padStart(3,'0')}`
  const ticket = { id, token, patient_name: name, status: 'waiting' }
  _queue.push(ticket)
  broadcast()
  return ticket
}

export function callTicket(id, counterId=1){
  _queue = _queue.map(t => t.id===id ? {...t, status:'called', counter_id:counterId} : t)
  broadcast()
}
export function startService(id){ _queue = _queue.map(t=> t.id===id?{...t,status:'in_service'}:t); broadcast() }
export function completeTicket(id){ _queue = _queue.map(t=> t.id===id?{...t,status:'completed'}:t); broadcast() }
export function resetQueue(){ _queue = []; broadcast() }

// auto-simulate arrival of patients (optional)
setInterval(()=>{
  // randomly add a new ticket occasionally
  if(Math.random() < 0.15){
    createTicket('Patient ' + String(Math.floor(Math.random()*90)+10))
  }
}, 60000)
