import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { editCharacters } from "../redux/slices/charactersSlice";
import type { Character } from "../types/characterTypes";
import type { RootState } from "../redux/store";

const EditPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const characterId = Number(id);

  const character = useSelector((state: RootState) =>
    state.characterSlice.characters.find((c) => c.id === characterId)
  );

  const [nameEdited, setNameEdited] = useState(character?.name ?? "");
  const [speciesEdited, setSpeciesEdited] = useState(character?.species ?? "");
  const [statusEdited, setStatusEdited] = useState(character?.status ?? "");

  const handleEditing = (id: number) => {
    const newCharacter: Character = {
      id,
      name: nameEdited,
      species: speciesEdited,
      status: statusEdited,
    };

    dispatch(editCharacters(newCharacter));
    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  if (!character) return <p>No se encontró el personaje a editar.</p>;

  return (
    <>
      <h1>This is create editPage</h1>
      <input
        placeholder="name"
        onChange={(e) => setNameEdited(e.target.value)}
        value={nameEdited}
      />
      <input
        placeholder="status"
        onChange={(e) => setStatusEdited(e.target.value)}
        value={statusEdited}
      />
      <input
        placeholder="species"
        onChange={(e) => setSpeciesEdited(e.target.value)}
        value={speciesEdited}
      />

      <button onClick={() => handleEditing(characterId)}>Save</button>
      <button onClick={handleCancel}>Cancel</button>
    </>
  );
};

export default EditPage;
