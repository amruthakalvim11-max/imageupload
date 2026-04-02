import Upload from "./components/Upload";

function App() {
  const handleUpload = (formData) => {
    console.log(formData.get("image"));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Image Upload</h1>
      <Upload onUpload={handleUpload} />
    </div>
  );
}

export default App;