import React from 'react';

const FIndHobby = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                    src="https://i.postimg.cc/Kv8tzjMR/detective-1424831-1280.webp"
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold">Find a place where you belong</h1>
                    <p className="py-6">
                        Discord servers are organized into topic-based channels where you can collaborate, share, and just talk about your day without clogging up a group chat.
                    </p>
                    <button className="btn btn-primary">Join Hub</button>
                </div>
            </div>
        </div>
    );
};

export default FIndHobby;