
import { NavLink } from "react-router-dom";

function Navbar(){

    return (

        <nav>

            <h2>REACT Week 2</h2>

             <div>
                <NavLink to="/" style={({isActive}) => ({

                    fontWeight:isActive ? "bold" : "normal"

                })}>Home</NavLink>
               
               <NavLink to="/About" style={({isActive}) => ({
                fontWeight:isActive? "bold" : "normal"
               })} >

               About
                
               </NavLink>
               
                <NavLink to="/contact" style={({isActive}) => ({
                fontWeight:isActive? "bold" : "normal"
               })} >Contact </NavLink>

                   <NavLink to="/product" style={({isActive}) => ({
                fontWeight:isActive? "bold" : "normal"
               })} > Product </NavLink>

                <NavLink to="/dashboard" style={({isActive}) => ({
                fontWeight:isActive? "bold" : "normal"
               })} > Dashboard </NavLink>

        </div>

        </nav>

       


    )
}

export default Navbar;

