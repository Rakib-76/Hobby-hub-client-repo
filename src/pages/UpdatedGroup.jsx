import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../Contexts/AuthProvider';
import Swal from 'sweetalert2';
import { useLoaderData } from 'react-router';  // react-router-dom thik kore niben

const UpdateGroup = () => {
    const user = useContext(AuthContext).user;
    console.log(user);
    const {_id,name,description,location,members,photo,date} = useLoaderData();
    // console.log(group);

     const [selectedCategory, setSelectedCategory] = useState("");
    
        const category = ["Drawing & Painting", "Photography", "Video Gaming", "Fishing", "Running", "Cooking", "Reading", "Writing"]

    // Initial category state from loaded data
    // const [selectedCategory, setSelectedCategory] = useState(loadedGroup.category || '');

    // // For controlled dropdown label, so it updates when selectedCategory changes
    // useEffect(() => {
    //     setSelectedCategory(loadedGroup.category || '');
    // }, [loadedGroup]);

    // const categoryList = ["Drawing & Painting", "Photography", "Video Gaming", "Fishing", "Running", "Cooking", "Reading", "Writing"];

     const handleUpdateGroup = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateGroup = Object.fromEntries(formData.entries());
        updateGroup.category = selectedCategory;
        console.log(updateGroup);


        // send updated coffee to the database
        fetch(`http://localhost:3000/groups/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateGroup)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({
                        
                        position: "top-end",
                        icon: "success",
                        title: "Updated successfully.",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                
            })


    }

    return (
       <div className='mt-10 p-10'>
            <h1 className='text-5xl font-bold text-center'>Update a group</h1>

            <form onSubmit={handleUpdateGroup}>
                <div className='grid grid-cols-1 md:grid-cols-2'>
                    <div className="card-body ">
                        <fieldset className="fieldset">
                            <label className="font-bold">Group Name</label>
                            <input type="text" className="input w-full" placeholder="Enter Your group name" name="name" defaultValue={name} />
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
                                    {category.map((item, i) => (
                                        <li key={i}><a onClick={() => setSelectedCategory(item)}>{item}</a></li>
                                    ))}
                                </ul>
                            </div>
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Description</label>
                            <input type="text" className="input w-full" placeholder="Enter description" name="description" defaultValue={description} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Meeting Location</label>
                            <input type="text" className="input w-full" placeholder="Enter Meeting Location" name="location" defaultValue={location} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Max Members</label>
                            <input type="number" className="input w-full" placeholder="Max Members" name="members" defaultValue={members} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Start Date</label>
                            <input type="date" className="input w-full" name="date" defaultValue={date}/>
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">User Name</label>
                            <input type="text" className="input w-full" name="username" value={user?.displayName || ''} />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">User Email</label>
                            <input type="email" className="input w-full" name="email" value={user?.email || ''}  />
                        </fieldset>
                    </div>
                </div>

                <div className="card-body">
                    <fieldset className="fieldset">
                        <label className="font-bold">Image URL</label>
                        <input type="text" className="input w-full" placeholder="Photo URL" name="photo" defaultValue={photo}/>
                    </fieldset>
                </div>

                <button className="btn btn-neutral mt-4 w-full">Update</button>
            </form>
        </div>
    );
};

export default UpdateGroup;
