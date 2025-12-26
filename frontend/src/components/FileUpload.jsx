import React from "react";
import { useState } from "react";
import axios from "axios";
import "./FileUpload.css";
const FileUpload = ({ account, provider, contract }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");

  const handleSubmit = async (e) => {
    e.preventDefault(); // So that on lcicking button, form does not reloads

    if (file) {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const readFile = await axios({
          method: "post",
          url: "https://api.pinata.cloud/pinning/pinFileToIPFS",
          data: formData,
          headers: {
            pinata_api_key: "85a1c03c4b372fc632ac",
            pinata_secret_api_key:
              "e207b83490ba3bf36d45acced217dc6329ddba3f67af76f066a3224926af97f6",
            "Content-Type": "multipart/form-data",
          },
        });
        const ImgHash = `https://gateway.pinata.cloud/ipfs/${readFile.data.IpfsHash}`;
        contract.add(account, ImgHash);
        alert("Successfully Image Uploaded");
        setFileName("No image selected");
        setFile(null);
      } catch (err) {
        console.log("Unable to upload image on pinate", err);
      }
    }
  };
  const retrieveFile = (e) => {
    const data = e.target.files[0]; // files is an array of objects
    console.log(data);
    const reader = new window.FileReader();
    reader.readAsArrayBuffer(data);
    reader.onloadend = () => {
      setFile(e.target.files[0]);
    }
    setFileName(e.target.files[0].name); 
    e.preventDefault();
  };

  return (
    <div className="top">
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="file-upload" className="choose">
          Choose the file
        </label>
        <input
          disabled={!account}
          type="file"
          id="file-upload"
          name="data"
          onChange={retrieveFile}
        />
        <span className="textArea">Image:: {fileName} </span>
        <button type="submit" className="upload" disabled = {!file}  >
          Upload{" "}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;

// API Key: 85a1c03c4b372fc632ac
// API Secret: e207b83490ba3bf36d45acced217dc6329ddba3f67af76f066a3224926af97f6
// JWT: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIyZjBiZmRmZS02NGY1LTQzOWQtYmRjMS04OWU0ZmE3OTI2ZGMiLCJlbWFpbCI6ImRhcnNoaXQyMzA4MjAwNUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiODVhMWMwM2M0YjM3MmZjNjMyYWMiLCJzY29wZWRLZXlTZWNyZXQiOiJlMjA3YjgzNDkwYmEzYmYzNmQ0NWFjY2VkMjE3ZGM2MzI5ZGRiYTNmNjdhZjc2ZjA2NmEzMjI0OTI2YWY5N2Y2IiwiZXhwIjoxNzkxOTc1NzEzfQ.M4rXTQUHtUS_HSMZoGx0NTOcnWYs4rC-5pgHNmHOu-Y
