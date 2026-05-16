import React, { useEffect, useState } from "react";

import {
  getLists,
  getSegments
} from "../../services/campaignService";

const Step2Recipients = ({ next }) => {

  const [lists, setLists] = useState([]);
  const [segments, setSegments] = useState([]);

  const [selectedLists, setSelectedLists] = useState([]);
  const [selectedSegments, setSelectedSegments] = useState([]);

  const [recipientCount, setRecipientCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {

      const listsRes = await getLists();
      const segmentsRes = await getSegments();

      setLists(listsRes.data);
      setSegments(segmentsRes.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleListSelect = (listId) => {

    let updatedLists;

    if (selectedLists.includes(listId)) {
      updatedLists = selectedLists.filter(id => id !== listId);
    } else {
      updatedLists = [...selectedLists, listId];
    }

    setSelectedLists(updatedLists);

    calculateRecipients(updatedLists);
  };

  const calculateRecipients = (updatedLists) => {

    let count = 0;

    updatedLists.forEach((id) => {

      const list = lists.find((l) => l.id === id);

      if (list) {
        count += list.contacts.length;
      }
    });

    setRecipientCount(count);
  };

  return (
    <div>

      <h2>Step 2 - Select Recipients</h2>

      <hr />

      <h3>Select Lists</h3>

      {
        lists.map((list) => (
          <div key={list.id}>

            <input
              type="checkbox"
              onChange={() => handleListSelect(list.id)}
            />

            {list.name}
            {" "}
            ({list.contacts.length} contacts)

          </div>
        ))
      }

      <hr />

      <h3>Select Segments</h3>

      {
        segments.map((segment) => (
          <div key={segment.id}>

            <input
              type="checkbox"
            />

            {segment.name}

          </div>
        ))
      }

      <hr />

      <h3>
        Estimated Recipients:
        {" "}
        {recipientCount}
      </h3>

      <button onClick={next}>
        Next
      </button>

    </div>
  );
};

export default Step2Recipients;