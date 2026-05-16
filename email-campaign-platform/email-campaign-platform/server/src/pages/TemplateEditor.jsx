import React, { useRef } from "react";

import EmailEditor from "react-email-editor";

import axios from "axios";


const TemplateEditor = () => {

  const emailEditorRef = useRef(null);


  const saveTemplate = () => {

    const editor = emailEditorRef.current.editor;

    editor.exportHtml(async (data) => {

      const { design, html } = data;

      await axios.post(
        "http://localhost:5000/api/templates",
        {
          name: "Welcome Template",
          category: "Welcome",
          design,
          html,
        }
      );

      alert("Template Saved");

    });

  };


  return (

    <div>

      <button onClick={saveTemplate}>
        Save Template
      </button>

      <EmailEditor
        ref={emailEditorRef}
      />

    </div>

  );

};

export default TemplateEditor;