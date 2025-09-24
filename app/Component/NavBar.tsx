import React from "react";
import { MdWbSunny } from "react-icons/md";
import { MdMyLocation } from "react-icons/md";
import { MdOutlineLocationOn } from "react-icons/md";
import SearchBar from "./SearchBar";

type NavBarProps = {
    searchValue: string;
    onSearchChange: React.ChangeEventHandler<HTMLInputElement>;
    onSearchSubmit: React.FormEventHandler<HTMLFormElement>;
    currentLocation: string;
};

export default function NavBar({ 
    searchValue, 
    onSearchChange, 
    onSearchSubmit, 
    currentLocation 
}: NavBarProps) {
    return(
        <nav className="shadow-sm sticky top-0 left-0 z-5 bg-white ">
            <div className="height  w-full flex justify-between items-center max-w-7xl px-3 mx-auto">
                
                  <div className="flex items-center gap-3 p-2">
                  
                  <h2 className="text-gray-500 text-3xl">weather</h2>  
                    <MdWbSunny className="text-3xl mt-1 text-yellow-300"/>
                    </div>
                    {/* <MdMyLocation className="text-2xl mt-1 text-gray-400"/> */}
                    <section className="flex gap-2 items-center">
                    <MdMyLocation className="text-2xl mt-1 text-gray-600 hover:opacity-80 cursor-pointer"/>
                    <MdOutlineLocationOn className="text-2xl mt-1 text-gray-600 hover:opacity-80 cursor-pointer"/>
                    <p className="text-white bg-slate-900/80 px-2 py-1 rounded text-sm">{currentLocation}</p>
                    <SearchBar 
                        value={searchValue}
                        onChange={onSearchChange}
                        onSubmit={onSearchSubmit}
                    />

               </section>
            </div>
        </nav>
    )
}
