import React from 'react';
import { useLoaderData } from 'react-router';

const DetailsGroup = () => {
    const group = useLoaderData();
    
    console.log(group);
    const { groupName, hobbyCategory, description, meetingLocation, maxMembers, startDate, imageUrl, userName, userEmail } = group;

    return (
        <div className='mt-10'>

            <div className="card bg-[#25262a] text-primary-content w-full">
                <div className="card-body">
                    <h2 className="card-title">Name:{groupName}</h2>
                    <h2 className="card-title">Category:{hobbyCategory}</h2>
                    <p>Description:{description}</p>
                    
                    <p>Meeting-Location:{meetingLocation}</p>
                    <p>Max-Members:{maxMembers}</p>
                    <p>Date:{startDate}</p>
                    <div className="card-actions justify-end">
                        <button className="btn">Join Now</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default DetailsGroup;