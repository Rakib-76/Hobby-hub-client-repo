import React, { useState } from 'react';
import { useLoaderData } from 'react-router'; // Make sure this is from 'react-router-dom'
import MyGroupCard from './MyGroupCard';

const MyGroupsPage = () => {
    const loadedGroups = useLoaderData();
    // console.log(loadedGroups);
    const [groups, setGroups] = useState([loadedGroups]);
    console.log(groups);
    
    // console.log(groups);

  
  
    return (
        <div className="p-4">
            <h1 className="text-2xl font-semibold mb-4 text-center">My Groups</h1>
           
                <div className='grid lg:grid-cols-3'>
                    { 
                        groups.map(group => (
                          <MyGroupCard
                          key={group._id}
                          group={group}
                          setGroups={setGroups} 
                          groups={groups} ></MyGroupCard>
                        ))
                 }
                </div>
           
        </div>
    );
};

export default MyGroupsPage;
