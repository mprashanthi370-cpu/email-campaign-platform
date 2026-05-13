import React from "react";

const Step1Details = ({ next }) => {
  return (
    <div>
      <h2>Step 1 - Campaign Details</h2>

      <input placeholder="Campaign Name" />
      <input placeholder="Subject" />
      <input placeholder="Preview Text" />
      <input placeholder="Sender Name" />
      <input placeholder="Sender Email" />

      <button onClick={next}>Next</button>
    </div>
  );
};

export default Step1Details;