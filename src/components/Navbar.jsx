import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Contexts/AuthProvider';
import { FaUserCircle } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Navbar = () => {

    const handleLogout = () => {
        // console.log("logout");
        logOut().then(() => {
            // here the follow the log out documentation from firebase authentication
             Swal.fire({
                                            position: "top-end",
                                            icon: "success",
                                            title: "Logout Successfully.",
                                            showConfirmButton: false,
                                            timer: 1500
                                        });
        }).catch((error) => {
            console.log(error);
        });
    };

    const { user, logOut } = use(AuthContext)
    console.log(user);
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Item 1</a></li>
                            <li><a>Item 1</a></li>
                            <li><a>Item 1</a></li>

                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">HobbyHub </a>
                    <h1>{user && user.email}</h1>
                </div>
                <div className="navbar-center hidden lg:flex ">

                    <ul className="menu menu-horizontal px-1">
                        <Link to='/'><li><a>Home</a></li></Link>
                        <li><a>All Groups</a></li>
                        <li><a>Create Group</a></li>
                        <li><a>My Groups</a></li>
                    </ul>
                </div>
                <NavLink className="navbar-end" to='/login'>
                    {/* <a className="btn">Login</a> */}
                    {user && user.photoURL  ? (
                        <img
                            className="w-10 h-10 rounded-full"
                            src={user.photoURL }
                            alt="User"
                        />
                    ) : (
                        <FaUserCircle className="w-10 h-10 text-gray-600" />
                    )}


                    {
                        user ? <button
                            //   onClick={handleLogout}
                            className='btn btn-primary px-10' onClick={handleLogout}>LogOut</button> : <span className='flex items-center  gap-1'>
                            <Link to='/login'> <button className='btn btn-primary'>Login</button> </Link>

                        </span>
                    }

                </NavLink>

            </div>
        </div>
    );
};

export default Navbar;