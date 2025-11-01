import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoriesPromis = fetch('/categories.json').then(res => res.json());  //sthir and constant show korarjonno ekhane logic build korsi

const Categorious = () => {
    const call = use(categoriesPromis)
    return (
        <div>
            <h3 className='font-bold'>All Caterogy ({call.length})</h3>
            <div className='grid grid-cols-1 mt-5 gap-5 '>
                {
                    call.map(data=> <NavLink 
                        key={data.id} 
                        className='btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-accent'
                        to={`/chetagory/${data.id}`}
                        >{data.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default Categorious;