import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// export default function Detail(){
//     const [first,setFirst] = useState("");
//     const [second,setSecond] = useState("");
//     const [list,setList] = useState([]);
    
//     function add(){
//         setList([...list,{first,second}]);
//         setFirst("");
//         setSecond("");
//     }

//     return(
//         <div>
//             <input type="text" value={first} onChange={(e) => setFirst(e.target.value)} placeholder="movie"/>
//             <input type="text" value={second} onChange={(e) => setSecond(e.target.value)} placeholder="Director"/>
//             <button onClick={add}>Add</button>
//             <table border={1}>
//                 <thead>
//                     <tr>
//                         <th>Movie</th>
//                         <th>Director</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {list.map((item,i) => (
//                         <tr key={i}>
//                             <td>{item.first}</td>
//                             <td>{item.second}</td>
//                         </tr>
//                     ))}
//                 </tbody>

//             </table>
//         </div>
//     )

    
// }

// export default function Detail(){
//     return(
//        <>
//        <center>
//         <h1>hello world</h1>
//         <p>Paragraph</p>
//        </center>
        
//        </>
//     )
// }
// {list.map((item,i) => (
//     <tr key={i}>
//         <td>{item.first}</td>
//         <td>{item.second}</td>
//     </tr>
// ))}

// export default function Detail(){
//     const nav = useNavigate()
// function handleButton(){
//     alert("you are not allowed")
//     nav("/login")
// }
//     return(
//         <>
//         <button onClick={handleButton}>login</button>
//         </>
//     )
// }

// export default function Detail(){
//     function useCounter(initial=0){
//         const[count,setCount] = useState(initial);
//         const increment=()=>setCount(count+1);
//         return{count,increment}
//     }
// }

// export default function Detail(){
//     useEffect(() =>{
//         fetch("https://api.example.com/users")
//         .then(res=>res.json)
//         .then(data=>setUsers(data));
//     },[])
// }

// export default function Detail(){
//     useEffect(() => {
//         fetch("https://api.example.com/users")
//         .then(res=>res.join)
//         .then(data=>setUser(data));
//     },[]);
//     return(

//     )
// }

export default function Detail(){
    const nav = useNavigate()
    function handleButton(){
        nav("/login");
        alert("you are logined")
    }
    return(
        <>
        <button onClick={handleButton}>login</button>
        </>
    )
}
