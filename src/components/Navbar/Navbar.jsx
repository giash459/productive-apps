import React from 'react';
import { Link, NavLink } from 'react-router';
import logoPng from '../../assets/logo.png';
import './navbar.css';

const Navbar = () => {
    const links = <>
        <NavLink to="/" className={`m-2 text-xl`}>Home</NavLink>
        <NavLink to="/apps" className={`m-2 text-xl`}>Apps</NavLink>
        <NavLink to="/installation" className={`m-2 text-xl`}>Installation</NavLink>
    </>
    return (
        <div className='w-[90%] mx-auto'>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Link to="/" className={`flex items-center`}>
                        <img className='w-4 h-4 lg:h-10 lg:w-10' src={logoPng} alt="" />
                        <p className="md:text-2xl md:font-bold md:ml-3 text-purple-600">HERO.IO</p>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <Link to={`https://github.com/giash459`}>
                        <div className='flex items-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-2 md:py-2 md:px-4 rounded-lg md:gap-3'>
                            <img className='w-4 md:w-10 rounded-full' src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="" />
                            <p className='md:text-xl text-white md:font-medium'>Contribute</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;