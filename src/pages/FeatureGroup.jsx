import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import FeaturedCard from './FeaturedCard';


const FeatureGroup = () => {
    const initialGroups = useLoaderData();
    const [groups,setGroups]=useState(initialGroups);
    console.log(groups);
    return (
        <div className='mt-10 p-5'>
           <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                groups.map(group => <FeaturedCard
                     key= {group._id}
                      group = {group}
                      groups={groups} 
                       setGroups={setGroups}
                      >
                      </FeaturedCard>)
            }
           </div>
        </div>
    );
};

export default FeatureGroup;