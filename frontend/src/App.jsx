import Upload from "../../contracts/out/Upload.sol/Upload.json";
import { useState, useEffect } from "react";
import { ethers } from "ethers"; // For frontend integration;
import Display from "./components/Display";
import Modal from "./components/Modal";
import "./App.css";
import FileUpload from "./components/FileUpload";

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);
  const [modalOpen, setModalOpen] = useState(null);

  useEffect(() => {
    const loadProvider = async () => {
      if (!window.ethereum) {
        console.log("Metamask is not installed !!");
        return;
      }

      try {
        await window.ethereum.request({ method: "eth_requestAccounts" });

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);

        const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
        const ctr = new ethers.Contract(contractAddress, Upload.abi, signer);
        setContract(ctr);
        setProvider(provider);
      } catch (err) {
        console.error("Failed to load provider:", err);
      }
    };

    loadProvider();

    //  Listen for account changes
    window.ethereum.on("accountsChanged", (accounts) => {
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        window.location.reload(); // reload page on account switch
      } else {
        setAccount(""); // no accounts connected
      }
    });

    //  Listen for network changes
    window.ethereum.on("chainChanged", (_chainId) => {
      window.location.reload(); // reload page on network change
    });

    // Cleanup listeners when component unmounts
    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", () => {});
        window.ethereum.removeListener("chainChanged", () => {});
      }
    };
  }, []);

  return (
    <>
      <h1>GDrive 3.0 </h1>
      <p>Account</p>
      <p> Account: {account ? account : "Not Connected"} </p>
      <FileUpload
        account = {account}
        provider = {provider}
        contract = {contract}
      ></FileUpload>
      <Display
        contract = {contract}
        account = {account}
      ></Display>
    </>
  );
}

export default App;

// 1:36:51h  