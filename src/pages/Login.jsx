// import React, { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { loginUser } from '../redux/authSlice'
// import { useNavigate } from 'react-router-dom'

// export default function Login() {
//   const [form, setForm] = useState({ username: '', password: '' })
//   const dispatch = useDispatch()
//   const { loading, error, user } = useSelector((s) => s.auth)
//   const navigate = useNavigate()

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       await dispatch(loginUser(form)).unwrap()
//       navigate('/products')
//     } catch (err) {
//       // handled via slice state
//     }
//   }

//   return (
//     <div className="container">
//       <div className="row justify-content-center">
//         <div className="col-md-4">
//           <h3 className="mb-3">Login</h3>
//           {error && <div className="alert alert-danger">{error}</div>}
//           <form onSubmit={handleSubmit}>
//             <div className="mb-2">
//               <input name="username" value={form.username} onChange={handleChange} className="form-control" placeholder="Username" />
//             </div>
//             <div className="mb-2">
//               <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Password" />
//             </div>
//             <button className="btn btn-primary w-100" disabled={loading}>{loading ? 'Logging...' : 'Login'}</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }


import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../redux/authSlice.js'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    if(username.trim()==='') return alert('Enter username')
    dispatch(login(username))
    navigate('/')
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{minHeight:'80vh'}}>
      <div className="card p-4 shadow" style={{width: '350px'}}>
        <h4 className="text-center mb-3">Login</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control mb-2" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  )
}
