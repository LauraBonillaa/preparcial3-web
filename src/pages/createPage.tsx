import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { saveCharacters } from "../redux/slices/charactersSlice";
const CreatePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [status, setStatus] = useState("");

  const handleAdd = () => {
    const newCharacter = {
      id: Date.now(),
      name: name,
      species: species,
      status: status,
    };
    dispatch(saveCharacters(newCharacter));
  };
  const handleNavigate = () => {
    navigate("/");
  };

  return (
    <>
      <h1>This is create CreatePage</h1>
      <button onClick={handleNavigate}>Go to home page</button>
      <input
        placeholder="name"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />
      <input
        placeholder="species"
        onChange={(e) => setSpecies(e.target.value)}
        value={species}
      />
      <input
        placeholder="status"
        onChange={(e) => setStatus(e.target.value)}
        value={status}
      />
      <button onClick={handleAdd}>Add character</button>
    </>
  );
};

export default CreatePage;
