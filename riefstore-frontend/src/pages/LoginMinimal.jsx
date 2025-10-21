// import { useState } from 'react';
// import { authMinimalService } from '../services/authMinimal';

// const LoginMinimal = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState('');

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage('');

//     const result = await authMinimalService.login(email, password);
    
//     if (result.success) {
//       setMessage('Login berhasil! Mengarahkan...');
//       setTimeout(() => {
//         window.location.href = '/dashboard';
//       }, 1000);
//     } else {
//       setMessage(result.message);
//     }
    
//     setLoading(false);
//   };

//   return (
//     <div style={{ 
//       minHeight: '100vh', 
//       display: 'flex', 
//       alignItems: 'center', 
//       justifyContent: 'center',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
//     }}>
//       <div style={{
//         background: 'white',
//         padding: '40px',
//         borderRadius: '10px',
//         boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
//         width: '100%',
//         maxWidth: '400px'
//       }}>
//         <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
//           RiefStore Login
//         </h2>
        
//         <form onSubmit={handleLogin}>
//           <div style={{ marginBottom: '20px' }}>
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '1px solid #ddd',
//                 borderRadius: '5px',
//                 fontSize: '16px'
//               }}
//             />
//           </div>
          
//           <div style={{ marginBottom: '20px' }}>
//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '1px solid #ddd',
//                 borderRadius: '5px',
//                 fontSize: '16px'
//               }}
//             />
//           </div>
          
//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: '100%',
//               padding: '12px',
//               background: loading ? '#ccc' : '#667eea',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               fontSize: '16px',
//               cursor: loading ? 'not-allowed' : 'pointer'
//             }}
//           >
//             {loading ? 'Memproses...' : 'Masuk'}
//           </button>
//         </form>
        
//         {message && (
//           <div style={{
//             marginTop: '20px',
//             padding: '10px',
//             background: message.includes('berhasil') ? '#d4edda' : '#f8d7da',
//             color: message.includes('berhasil') ? '#155724' : '#721c24',
//             borderRadius: '5px',
//             textAlign: 'center'
//           }}>
//             {message}
//           </div>
//         )}
        
//         <div style={{ marginTop: '30px', textAlign: 'center' }}>
//           <h4>Test Accounts:</h4>
//           <p><strong>Admin:</strong> admin@riefstore.com / admin123</p>
//           <p><strong>Staff:</strong> staff@riefstore.com / staff123</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginMinimal;