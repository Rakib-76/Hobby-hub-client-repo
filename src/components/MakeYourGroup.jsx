import React from 'react';

const MakeYourGroup = () => {
    return (
       <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://i.postimg.cc/m2H7vJfr/istockphoto-997323910-2048x2048.jpg)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
       Have a server you want to add to Discovery?
      </p>
      <button className="btn btn-primary">Make Your Community Public</button>
    </div>
  </div>
</div>
    );
};

export default MakeYourGroup;