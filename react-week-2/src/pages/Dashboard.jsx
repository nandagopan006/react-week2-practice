import { useNavigate } from "react-router-dom"


function Dashboard(){
const navigate=useNavigate()

function handleLogout(){
    navigate("/login")
}
    return (
        <>
       <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Welcome to your Dashboard! 🎉</h2>
    </div>
    <div style={{ textAlign: "center", padding: "40px" }}>
        <br />
        <br />
        <button onClick={handleLogout}> Logout</button>
    </div>
    </>
    )
}
export default Dashboard