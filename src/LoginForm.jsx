// // import { useState } from "react";
// // import "./LoginForm.css";

// // function LoginForm() {
// //   const [loginData, setLoginData] = useState({
// //     username: "",
// //     password: "",
// //   });

// //   const [error, setError] = useState("");

// //   const handleChange = (e) => {
// //     setLoginData({
// //       ...loginData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!loginData.username || !loginData.password) {
// //       setError("Please fill all fields.");
// //       return;
// //     }

// //     try {
// //       // Later replace with actual API
// //       console.log(loginData);

// //       alert("Login Successful");

// //       // Example
// //       // navigate("/customerhome");

// //     } catch (err) {
// //       setError("Invalid username or password.");
// //     }
// //   };

// //   return (
// //     <div className="login-container">
// //       <div className="login-card">
// //         <h1 className="title">Login</h1>

// //         <form onSubmit={handleSubmit}>
// //           <div className="form-group">
// //             <label>Username</label>

// //             <input
// //               type="text"
// //               name="username"
// //               placeholder="Enter your username"
// //               value={loginData.username}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="form-group">
// //             <label>Password</label>

// //             <input
// //               type="password"
// //               name="password"
// //               placeholder="Enter your password"
// //               value={loginData.password}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {error && <p className="error">{error}</p>}

// //           <button type="submit" className="signin-btn">
// //             Sign In
// //           </button>

// //           <p className="register-link">
// //             New User?
// //             <a href="#"> Sign up here</a>
// //           </p>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }

// // export default LoginForm;

// import { useState } from "react";
// import "./LoginForm.css";
// import { Link } from "react-router-dom";

// function LoginForm() {
//   const [loginData, setLoginData] = useState({
//     username: "",
//     password: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setLoginData({
//       ...loginData,
//       [name]: value,
//     });

//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!loginData.username || !loginData.password) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     try {
//       // Replace this URL with your backend endpoint
//       const response = await fetch("http://localhost:8080/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(loginData),
//       });

//       if (!response.ok) {
//         throw new Error("Invalid username or password");
//       }

//       const data = await response.json();

//       console.log("Login Successful:", data);

//       alert("Login Successful!");

//       // Example redirect after login
//       // window.location.href = "/customerhome";

//     } catch (err) {
//       setError("Invalid username or password.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">

//         <h1 className="title">Login</h1>

//         <form onSubmit={handleSubmit}>

//           <div className="form-group">
//             <label>Username</label>

//             <input
//               type="text"
//               name="username"
//               placeholder="Enter your username"
//               value={loginData.username}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Password</label>

//             <input
//               type="password"
//               name="password"
//               placeholder="Enter your password"
//               value={loginData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {error && <p className="error-message">{error}</p>}

//           <button type="submit" className="signin-btn">
//             Sign In
//           </button>

//           <p className="register-link">
//             New User?
//             <Link to="/register"> Sign up here</Link>
//           </p>

//         </form>

//       </div>
//     </div>
//   );
// }

// export default LoginForm;