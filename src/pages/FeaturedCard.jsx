import React from 'react';
import { AiFillEdit } from 'react-icons/ai';
import { MdDelete, MdOutlineRemoveRedEye } from 'react-icons/md';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const FeaturedCard = ({ group, groups, setGroups }) => {
    const { _id, name,category, photo } = group;
    console.log(group);

    
    return (
        // <div>

        //     <div className="card card-side bg-base-100 shadow-sm p-10 border flex items-center">
        //         <figure>
        //             <img
        //                 src={photo}
        //                 alt="Coffee" />
        //         </figure>
        //         <div className="card-body ">
        //             <h2 className="card-title">Name:{name}</h2>
        //             <p>Price:{price}</p>
        //             <p>Quantity:{quantity}</p>
        //             <div className="card-actions justify-end">
        //             </div>
        //         </div>
        //         <div className="join join-vertical gap-2">
        //             <Link to={`/detailsGroup/${_id}`}>
        //                 <button className="btn join-item"><MdOutlineRemoveRedEye /></button>
        //             </Link>
        //             <Link to={`/updateCoffee/${_id}`}>
        //                 <button className="btn join-item"><AiFillEdit /></button>
        //             </Link>
        //             <button className="btn join-item" onClick={() => handleDeleteCoffee(_id)}><MdDelete /></button>
        //         </div>
        //     </div>

        // </div>

<div className="overflow-x-auto mt-10 p-5">
  <table className="table w-full">
    {/* Table Head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>Category</th>
        <th>Details</th>
      </tr>
    </thead>
    
    {/* Table Body */}
    <tbody>
      <tr>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src={photo}
                  alt="Group"
                />
              </div>
            </div>
            <div>
              <div className="font-bold">{name}</div>
            </div>
          </div>
        </td>
        <td>
          <div>{category}</div>
        </td>
        <td>
          <button className="btn btn-ghost btn-xs">See more</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>

    );
};

export default FeaturedCard;