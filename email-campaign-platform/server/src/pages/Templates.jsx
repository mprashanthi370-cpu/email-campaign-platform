import React, { useEffect, useState } from "react";

import axios from "axios";


const Templates = () => {

  const [templates, setTemplates] = useState([]);


  // =========================================
  // FETCH TEMPLATES
  // =========================================

  const fetchTemplates = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/templates"
      );

      setTemplates(response.data.data);

    } catch (error) {

      console.log(error);

    }

  };


  // =========================================
  // DELETE TEMPLATE
  // =========================================

  const deleteTemplate = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/templates/${id}`
      );

      fetchTemplates();

    } catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    fetchTemplates();

  }, []);


  return (

    <div style={{ padding: "20px" }}>

      <h1>Template Library</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >

        {templates.map((template) => (

          <div
            key={template.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
            }}
          >

            <h3>{template.name}</h3>

            <p>
              Category: {template.category}
            </p>

            <button>
              Edit
            </button>

            <button
              onClick={() =>
                deleteTemplate(template.id)
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

};

export default Templates;