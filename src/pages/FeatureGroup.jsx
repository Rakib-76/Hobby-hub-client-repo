import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import FeaturedCard from './FeaturedCard';


const FeatureGroup = () => {
    const initialGroups = useLoaderData();
    // console.log(initialGroups);
    const [groups, setGroups] = useState([initialGroups]);
    // console.log(groups);
    return (
        <div className="overflow-x-auto mt-10 p-5">
            <table className="table w-full">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {groups.map(group => (
                        <tr key={group._id}>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img src={group.photo} alt="Group" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{group.name}</div>
                                    </div>
                                </div>
                            </td>
                            <td>{group.category}</td>
                            <td>
                                <Link to={`/detailsGroup/${group._id}`}>
                                    <button className="btn ">See More</button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FeatureGroup;