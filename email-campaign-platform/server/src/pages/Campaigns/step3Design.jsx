import React, { useState } from "react";

const Step3Design = () => {
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    alert("Design Saved Successfully!");
  };

  return (
    <div style={styles.container}>
      <h1>Email Campaign Design</h1>

      <div style={styles.formGroup}>
        <label>Email Subject</label>

        <input
          type="text"
          placeholder="Enter email subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={styles.input}
        />
      </div>

      <div style={styles.formGroup}>
        <label>Email Content</label>

        <textarea
          rows="10"
          placeholder="Write email content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.textarea}
        />
      </div>

      <button onClick={handleSave} style={styles.button}>
        Save Design
      </button>

      <div style={styles.preview}>
        <h2>Email Preview</h2>

        <h3>{subject}</h3>

        <p>{content}</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial",
  },

  formGroup: {
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    fontSize: "16px",
  },

  textarea: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    fontSize: "16px",
  },

  button: {
    padding: "12px 20px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },

  preview: {
    marginTop: "40px",
    padding: "20px",
    border: "1px solid gray",
  },
};

export default Step3Design;