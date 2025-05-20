// import React from 'react';

// const CreateGroup = () => {
//     return (
//         <div className='mt-10 p-10'>
//             <h1 className='text-5xl font-bold text-center'>Create a group</h1>

//             <form>
//                 <div className='grid grid-cols-1 md:grid-cols-2'>
//                     <div className="card-body ">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Group Name
//                             </label>
//                             <input type="text" className="input  w-full" placeholder="Enter Your group name" name="name" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Hobby Category</label>
//                             {/* <input type="Text" className="input  w-full" placeholder="Enter coffe price" name="category" /> */}
//                             <div className="dropdown">
//                                 <div tabIndex={0} role="button" className="btn   w-full m-1">Hobby Category</div>
//                                 <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-full p-2 shadow-sm">
//                                     <li><a>Drawing & Painting</a></li>
//                                     <li><a>Photography</a></li>
//                                     <li><a>Video Gaming</a></li>
//                                     <li><a>Fishing</a></li>
//                                     <li><a>Running</a></li>
//                                     <li><a>Cooking</a></li>
//                                     <li><a>Reading</a></li>
//                                     <li><a>Writing</a></li>
//                                 </ul>
//                             </div>

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Description</label>
//                             <input type="text" className="input  w-full" placeholder="Enter description " name="description" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Meeting Location	</label>
//                             <input type="text" className="input  w-full" placeholder="Enter Meeting Location" name="location" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Max Members</label>
//                             <input type="text" className="input  w-full" placeholder="Max Members" name="members" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">Start Date	</label>
//                             <input type="text" className="input  w-full" placeholder="Start Date" name="date" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">User Name</label>
//                             <input type="text" className="input  w-full" placeholder="Enter User Name" name="username" />

//                         </fieldset>
//                     </div>
//                     <div className="card-body">
//                         <fieldset className="fieldset">
//                             <label className="font-bold">User Email	</label>
//                             <input type="email" className="input  w-full" placeholder="Enter User Email	" name="email" />

//                         </fieldset>
//                     </div>


//                 </div>
//                 <div className="card-body">
//                     <fieldset className="fieldset">
//                         <label className="font-bold">Image URL	</label>
//                         <input type="text" className="input  w-full" placeholder="Photo URL" name="photo" />

//                     </fieldset>
//                 </div>
//                 <button className="btn btn-neutral mt-4 w-full">Create</button>
//             </form>
//         </div>
//     );
// };

// export default CreateGroup;







import React, { useState, useContext } from 'react';
import { AuthContext } from '../Contexts/AuthProvider';

const CreateGroup = () => {
    const { user } = useContext(AuthContext);
    const [selectedCategory, setSelectedCategory] = useState("");

    const category =["Drawing & Painting", "Photography", "Video Gaming", "Fishing", "Running", "Cooking", "Reading", "Writing"]

    const handleCreateGroup = (e) => {
        e.preventDefault();
        const form = e.target;

        const groupData = {
            name: form.name.value,
            category: selectedCategory,
            description: form.description.value,
            location: form.location.value,
            members: form.members.value,
            date: form.date.value,
            username: form.username.value,
            email: form.email.value,
            photo: form.photo.value
        };

        console.log(groupData);
        // Backend e pathano code ekhane add korbe
    };

    return (
        <div className='mt-10 p-10'>
            <h1 className='text-5xl font-bold text-center'>Create a group</h1>

            <form onSubmit={handleCreateGroup}>
                <div className='grid grid-cols-1 md:grid-cols-2'>
                    <div className="card-body ">
                        <fieldset className="fieldset">
                            <label className="font-bold">Group Name</label>
                            <input type="text" className="input w-full" placeholder="Enter Your group name" name="name" />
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
                            <input type="text" className="input w-full" placeholder="Enter description" name="description" />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Meeting Location</label>
                            <input type="text" className="input w-full" placeholder="Enter Meeting Location" name="location" />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Max Members</label>
                            <input type="number" className="input w-full" placeholder="Max Members" name="members" />
                        </fieldset>
                    </div>

                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="font-bold">Start Date</label>
                            <input type="date" className="input w-full" name="date" />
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
                        <input type="text" className="input w-full" placeholder="Photo URL" name="photo" />
                    </fieldset>
                </div>

                <button className="btn btn-neutral mt-4 w-full">Create</button>
            </form>
        </div>
    );
};

export default CreateGroup;
