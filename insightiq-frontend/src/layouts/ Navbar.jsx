import { Link } from "react-router-dom";

function Navbar(){


return (

<nav className="flex justify-between items-center px-10 py-5 shadow">

    <h2 className="text-2xl font-bold">
      InsightIQ AI
    </h2>


    <div className="flex gap-6">

      <Link to="/">
        Home
      </Link>

      <Link to="/upload">
        Upload
      </Link>

      <Link to="/dashboard">
        Dashboard
      </Link>


    </div>


</nav>

)

}


export default Navbar;