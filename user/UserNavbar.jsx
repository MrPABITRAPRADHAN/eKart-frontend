import { NavLink , Link} from 'react-router-dom';
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ekart from '../images/ekart.png'
// import Button from 'react-bootstrap/Button';
import "../Style/AdminNavbar.css"


function UserNavbar({onContactClick}) {

  function showsidebar() {
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "block";
  }

  function hidesidebar() {
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "none";
  }

  return (
    <div className="AdminNavbar">
      <div className="logo">
        <img src={ekart} alt="logo" />
      </div>
      <div className="links">
        <NavLink to='/' className='li'>Home</NavLink>
        <NavLink to='/userAbout' className='li'>Overview</NavLink>
        <NavLink to='/userViewProducts' className='li'>Products</NavLink>
        {/* <NavLink className='li' onClick={onContactClick}>Contact</NavLink> */}
        <button style={{backgroundColor:"#EB4235"
        }}><NavLink className='text-white ' to='/landing' >Login</NavLink></button>
        <NavLink to='/userCart' className='li'><ShoppingCartIcon />Cart</NavLink>
      </div>

      <div className="sidebar flex flex-col">
       <div className="side flex flex-col">
         <div className="cross" >
           <i className="fa-solid fa-xmark" onClick={hidesidebar} ></i>
        </div>
        <Link to='/' className='item1' onClick={hidesidebar}>Home</Link>
        <Link to='/userAbout' className='item1' onClick={hidesidebar}>About</Link>
        <Link to='/userViewProducts' className='item1' onClick={hidesidebar}>Products</Link>
        <Link to='/contact' className='item1' onClick={hidesidebar}>Contact</Link>
        <Link to='/landing'  variant="outline-primary" onClick={hidesidebar}>Login</Link>
        <Link to='/userCart' className='item1' onClick={hidesidebar}><ShoppingCartIcon />Cart</Link>
       </div>
      </div>

      <div className="menu h-5 w-10 flex item-center justify-center text-2xl cursor-pointer " onClick={showsidebar}>
        <i className="fa-solid fa-bars"></i></div>
        {/* <i className="fa-solid fa-x"></i> */}
    </div>
  );
}

export default UserNavbar;