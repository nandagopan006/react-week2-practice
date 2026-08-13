    import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>The page you are looking for doesn't exist.</p>
      
      {/* Give the user a way back home! */}
      <Link to="/" style={{ textDecoration: "underline", color: "blue" }}>
        Go back to Home
      </Link>
    </div>
  );
}

export default NotFound;