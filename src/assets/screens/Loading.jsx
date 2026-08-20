import logo from "../images/logo.svg";
import "./Loading.css";

export function Loading() {
  return (
    <main className="loading-screen">
      <div className="loading-content">

        <img
          src={logo}
          alt="FreshCart"
          className="loading-logo"
        />

        <div className="loading-spinner"></div>

        <p className="loading-text">
          Getting everything fresh...
        </p>

      </div>
    </main>
  );
}