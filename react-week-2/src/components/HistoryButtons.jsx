
import { useNavigate } from "react-router-dom";

function HistoryButtons(){
    const navigate=useNavigate()

    function handleGoBack(){
        navigate(-1)
    }
    function handleGoForward(){
        navigate(1)
    }

    return (
    <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
      {/* Back Button */}
      <button onClick={handleGoBack}>
        ← Go Back
      </button>

      {/* Forward Button */}
      <button onClick={handleGoForward}>
        Go Forward →
      </button>
    </div>
  );

}
export default HistoryButtons;