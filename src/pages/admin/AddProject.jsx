const handleUpload = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append("title", title);
  formData.append("category", category);
  formData.append("image", fileInput.files[0]); // The actual file object

  await axios.post("http://localhost:5000/api/projects", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  alert("Project Saved!");
};