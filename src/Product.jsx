import './Product.css'
import { NavLink } from "react-router"
/*
import Category from '../components/Headers/Category'
import Men from '../components/Headers/Men'
import Sale from '../components/Headers/Sale'
import Trending from '../components/Headers/Trending'
import Women from '../components/Headers/Women'
*/

export default function Product() {
  const imgLink = "../logo.png";
  return (
    <div className = "navbar">
      <img src={imgLink} alt="logo" className="logo" />
      <ul className = "items">
        <li className = "item"><NavLink to="/category">Category</NavLink></li>
        <li className = "item"><NavLink to="/men">Men</NavLink></li>
        <li className = "item"><NavLink to="/women">Women</NavLink></li>
        <li className = "item"><NavLink to="/trending">Trending</NavLink></li>
        <li className = "item"><NavLink to="/sale">Sale</NavLink></li>
      </ul>
    </div>
  )
}