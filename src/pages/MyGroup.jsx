import React, { useState } from 'react';
import { useLoaderData } from 'react-router'; // Make sure this is from 'react-router-dom'

const MyGroupsPage = () => {
    const loadedGroups = useLoaderData();// This comes from loader based on user email
    console.log(loadedGroups);
    const [groups, setGroups] = useState(loadedGroups);
    console.log(groups);

    const handleUpdate = (id) => {
        console.log("Update group", id);
        // Navigate to update page or open modal
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure?")) {
            fetch(`http://localhost:3000/groups/${id}`, { method: 'DELETE' })
                .then(() => setGroups(prev => prev.filter(g => g.id !== id)));
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-semibold mb-4">My Groups</h1>
            <table className="table-auto w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Description</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {groups.length > 0 ? (
                        groups.map(group => (
                            <tr key={group.id}>
                                <td className="border px-4 py-2">{group.name}</td>
                                <td className="border px-4 py-2">{group.description}</td>
                                <td className="border px-4 py-2">
                                    <button onClick={() => handleUpdate(group.id)} className="bg-blue-500 text-white px-3 py-1 mr-2 rounded">
                                        Update
                                    </button>
                                    <button onClick={() => handleDelete(group.id)} className="bg-red-500 text-white px-3 py-1 rounded">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr><td colSpan="3" className="text-center py-4">No groups created yet.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default MyGroupsPage;
