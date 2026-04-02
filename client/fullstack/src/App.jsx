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
//Imafe upload feature added to the app component. The Upload component is imported and used to handle image uploads. The handleUpload function logs the uploaded image file to the console.