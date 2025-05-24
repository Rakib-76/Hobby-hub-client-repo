import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';


const MyGroupCard = ({ group, groups,setGroups}) => {

    const {
        _id,
        name,
        category,
        description,
        meetingLocation,
        members,
        date,
        photo,
        username,
        email,
    } = group;

    const handleDeleteGroup = (_id) => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);
            if (result.isConfirmed) {


                fetch(`https://tenth-assignment-server-phi.vercel.app/groups/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after deleted', data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            const remainingGroups = groups.filter(grp => grp._id !== _id)
                            console.log(remainingGroups);;
                            setGroups(remainingGroups);

                        }
                    })

            }
        });
    }


    return (
        <div className="card bg-base-100 max-w-96 mx-auto shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={photo}
                    alt="Photo"
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">Name:{name}</h2>
                <p ><span className='font-bold'>Category:</span>{category}</p>
                <p><span className='font-bold'>Description:</span>{description}</p>
                <p><span className='font-bold'>eeting-Location:</span>{meetingLocation}</p>
                <p><span className='font-bold'>Members:</span>{members}</p>
                <p><span className='font-bold'>Username:</span>{username}</p>
                <p><span className='font-bold'>Email:</span>{email}</p>
                <p><span className='font-bold'>Date:</span>{date}</p>
                <div className="card-actions">
                   <Link to={`/updategroup/${_id}`}>
                    <button className="btn btn-primary">Update</button>
                   </Link>
                    <button className="btn btn-primary" onClick={() => handleDeleteGroup(_id)}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default MyGroupCard;
