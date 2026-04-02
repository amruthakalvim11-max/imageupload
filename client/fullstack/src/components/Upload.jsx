import React, { useState, useEffect } from "react";

function Upload({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");

  const validateFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      return "Only JPG and PNG allowed";
    }

    if (file.size > 5 * 1024 * 1024) {
      return "File must be under 5MB";
    }

    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const err = validateFile(file);

    if (err) {
      setError(err);
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    setError("");

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const url = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(url);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    onUpload(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {previewUrl && (
        <img
          src={previewUrl}
          alt="preview"
          style={{ width: "200px", marginTop: "10px" }}
        />
      )}

      <button
        type="submit"
        disabled={!selectedFile || error}
        style={{ display: "block", marginTop: "10px" }}
      >
        Upload
      </button>
    </form>
  );
}

export default Upload;