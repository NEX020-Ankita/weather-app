import React from "react";

type SearchBarProps = {
    value: string,
    onChange: React.ChangeEventHandler<HTMLInputElement>,
    onSubmit: React.FormEventHandler<HTMLFormElement>
};

export default function SearchBar({ value, onChange, onSubmit }: SearchBarProps) {
    return(
        <form onSubmit={onSubmit}>
            <div className="flex items-center gap-3"> 
                <input 
                    type="text" 
                    value={value}
                    onChange={onChange}
                    placeholder="SearchBar" 
                    className="px-4 py-2 w-[230px] border border-gray-300 rounded-l-md focus:outline-none hover:bg-blue-300 h-full" 
                />
                <button type="submit" className="bg-blue-500 text-white rounded-r-md p-2">Search</button>
            </div>
        </form>
    )
}