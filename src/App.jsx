// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function App() {
// //   const [users, setUsers] = useState([]);

// //   useEffect(() => {
// //     axios.get("http://localhost:5000/api/users")
// //       .then(res => {
// //         setUsers(res.data);
// //       });
// //   }, []);

// //   return (
// //     <div>
// //       <h1>User List</h1>

// //       {users.map(user => (
// //         <p key={user._id}>
// //           {user.name} - {user.age}
// //         </p>
// //       ))}
// //     </div>
// //   );
// // }

// // export default App;

// import { useState, useEffect } from "react";

// function App() {
//   const [calories, setCalories] = useState([]); //state này dùng để lưu danh sách calories từ dtb
//   //calories --> dữ liệu
//   //setCalories --> function để cập nhật dữ liệu
//   const [value, setValue] = useState(""); //state dùng lưu giá trị user nhập vào input
//   //vd: user nhập: 250, thì value = "250"

//   const fetchCalories = async () => { //function gọi api lấy calories
//     //function dùng để lấy dữ liệu từ backend

//     const res = await fetch("http://localhost:5000/api/calories"); //gọi api backend, backend trả dữ liệu JSON
//     const data = await res.json(); //convert JSON ra calories: 200, createAt:....
//     setCalories(data); //lưu vào state
//   };

//   //khi component load lần đầu --> gọi api lấy calories
//   useEffect(() => {
//     fetchCalories();
//   }, []);  //chỉ chạy 1 lần khi component mount
//   //nếu ko có [] thì render -> gọi api -> render -> gọi api -> loop

//   const addCalorie = async () => { //function này chạy khi user bấm add
//     const body = { //tạo body gửi lên backend
//       calories: Number(value),
//       createdAt: new Date().toISOString() //tạo thời gian chuẩn UTC
//       //2026-03-12T10:30:00.000Z --> backend thường lưu dạng này
//     }; 

//     await fetch("http://localhost:5000/api/calories", { //gọi API: POST /api/calories
//       method: "POST", //gửi dữ liệu để tạo record mới 
//       headers: { //báo backend: dữ liệu gửi lên là JSON
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(body) //obj JS: { calories:300 } sẽ thành JSON string: "{ calories:300 }"
//     });

//     setValue(""); //reset input 
//     //sau khi add: input = rỗng  --> UX tốt hơn
//     fetchCalories(); //sau khi thêm calories --> load lại history để hiển thị record mới
//   };

//   //function format time
//   //backend trả: 2026-03-12T10:30:00.000Z --> user khó đọc
//   //function này convert thành: 12/3/2026, 17:30:00 
//   //phụ thuộc vào timezone máy
//   const formatTime = (time) => {
//     return new Date(time).toLocaleString();
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Calorie Test</h2>

//       <input
//         value={value}
//         onChange={(e) => setValue(e.target.value)} //khi user nhập 250 -> react update: value: "250"
//         placeholder="Calories"
//       />

//       <button onClick={addCalorie}>Add</button> {/*khi click addCalorie() - gọi api post */}

//       <h3>History</h3>

//       //render list calories, loop qua array 
//       {/* [
//             {calories:200},
//             {calories:300}
//           ] */}

//       {calories.map((item) => (
//         <div key={item._id}> {/* render từng item, react cần key để tối ưu render */}
//         {/* _id là ID mongoDB */}
//           {item.calories} kcal - {formatTime(item.createdAt)}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

// // import { useState, useEffect } from "react";

// // function App() {
// //   const [calories, setCalories] = useState([]); 
// //   const [value, setValue] = useState("");

// //   const fetchCalories = async () => {
// //     const res = await fetch("http://localhost:5000/api/calories");
// //     const data = await res.json();
// //     setCalories(data);
// //   };

// //   useEffect(() => {
// //     fetchCalories();
// //   }, []);  

// //   const addCalorie = async () => {
// //     const body = {
// //       calories: Number(value),
// //       createdAt: new Date().toISOString()
// //     };

// //     await fetch("http://localhost:5000/api/calories", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json"
// //       },
// //       body: JSON.stringify(body)
// //     });

// //     setValue("");
// //     fetchCalories();
// //   };

// //   const formatTime = (time) => {
// //     return new Date(time).toLocaleString();
// //   };

// //   return (
// //     <div style={{ padding: 20 }}>
// //       <h2>Calorie Tracker</h2>

// //       <input
// //         value={value}
// //         onChange={(e) => setValue(e.target.value)}
// //         placeholder="Calories"
// //       />

// //       <button onClick={addCalorie}>Add</button>

// //       <h3>History</h3>

// //       {calories.map((item) => (
// //         <div key={item._id}>
// //           {item.calories} kcal - {formatTime(item.createdAt)}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // export default App;


// //tóm tắt flow 
// // useEffect
// //    ↓
// // fetchCalories()
// //    ↓
// // GET /api/calories
// //    ↓
// // setCalories()
// //    ↓
// // render history

// //user thêm calories
// // input 300
// //    ↓
// // click Add
// //    ↓
// // POST /api/calories
// //    ↓
// // fetchCalories()
// //    ↓
// // update UI




import Navbar from "./component/Navbar";

function App() {
  return (
    <div className="container">
      <h1>Theme Context</h1>

      <Navbar />
    </div>
  );
}

export default App;