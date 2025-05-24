
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../Contexts/AuthProvider';
import Swal from 'sweetalert2';
import { useLoaderData } from 'react-router'; 

const UpdateGroup = () => {
    const user = useContext(AuthContext).user;
    const { _id, name, description, location, members, photo, date, category: existingCategory } = useLoaderData();

    const categoryOptions = [
        "Drawing & Painting",
        "Photography",
        "Video Gaming",
        "Fishing",
        "Running",
        "Cooking",
        "Reading",
        "Writing"
    ];

    const [selectedCategory, setSelectedCategory] = useState('');

    
    useEffect(() => {
        setSelectedCategory(existingCategory || '');
    }, [existingCategory]);

    const handleUpdateGroup = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateGroup = Object.fromEntries(formData.entries());

        updateGroup.category = selectedCategory;
        console.log(updateGroup);

        fetch(`https://tenth-assignment-server-phi.vercel.app/groups/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateGroup)
        })
        .then(res => res.json())
        .then(data => {
            if (data.modifiedCount) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Updated successfully.",
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        });
    };

    return (
        <div className='mt-10 p-10'>
            <h1 className='text-5xl font-bold text-center'>Update a group</h1>

            <form onSubmit={handleUpdateGroup}>
                <div className='grid grid-cols-1 md:grid-cols-2'>
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Group Name</label>
                            <input type="text" className="input w-full" name="name" defaultValue={name} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Hobby Category</label>
                            <div className="dropdown w-full">
                                <div tabIndex={0} role="button" className="btn w-full m-1">
                                    {selectedCategory || "Select Hobby"}
                                </div>
                                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-full p-2 shadow-sm">
                                    {categoryOptions.map((item, i) => (
                                        <li key={i}>
                                            <a
                                                onClick={() => setSelectedCategory(item)}
                                                className={selectedCategory === item ? "font-bold text-blue-600" : ""}
                                            >
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Description</label>
                            <input type="text" className="input w-full" name="description" defaultValue={description} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Meeting Location</label>
                            <input type="text" className="input w-full" name="location" defaultValue={location} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Max Members</label>
                            <input type="number" className="input w-full" name="members" defaultValue={members} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Start Date</label>
                            <input type="date" className="input w-full" name="date" defaultValue={date} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">User Name</label>
                            <input type="text" className="input w-full" name="username" value={user?.displayName || ''} readOnly />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">User Email</label>
                            <input type="email" className="input w-full" name="email" value={user?.email || ''} readOnly />
                        </fieldset>
                    </div>
                </div>

                <div className="card-body">
                    <fieldset className="fieldset">
                        <label className="font-bold">Image URL</label>
                        <input type="text" className="input w-full" name="photo" defaultValue={photo} />
                    </fieldset>
                </div>

                <button className="btn btn-neutral mt-4 w-full">Update</button>
            </form>
        </div>
    );
};

export default UpdateGroup;
