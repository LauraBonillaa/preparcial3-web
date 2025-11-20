import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect } from "react";
import {
  setCharacters,
  deleteCharacters,
} from "../redux/slices/charactersSlice";
import { toggleUserType } from "../redux/slices/authSlice"; // 👈 NUEVO
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const characterSlice = useSelector(
    (state: RootState) => state.characterSlice.characters
  );

  // 👇 NUEVO: sacamos el tipo de usuario del estado global
  const userType = useSelector((state: RootState) => state.userSlice.userType);
  const isAdmin = userType === "admin";

  useEffect(() => {
    if (characterSlice.length > 0) return;

    const getCharacters = async () => {
      try {
        const data = await fetch(
          "https://rickandmortyapi.com/api/character"
        ).then((res) => res.json());

        dispatch(setCharacters(data.results));
      } catch (error) {
        console.log("Error mostrando data", error);
      }
    };
    getCharacters();
  }, [dispatch, characterSlice.length]);

  const handleNavigate = () => {
    // solo navegamos a /create si es admin
    if (!isAdmin) return;
    navigate("/create");
  };

  // 👇 NUEVO: botón para simular cambio admin <-> user
  const handleToggleUserType = () => {
    dispatch(toggleUserType());
  };

  return (
    <>
      <h1>This is create HomePage</h1>

      {/* 👇 Info del tipo de usuario actual + botón de cambio */}
      <p>
        Tipo de usuario actual: <strong>{userType}</strong>
      </p>
      <button onClick={handleToggleUserType}>
        Cambiar a {isAdmin ? "user" : "admin"}
      </button>

      {/* 👇 Solo admin puede ver el botón de crear */}
      {isAdmin && <button onClick={handleNavigate}>Create a character</button>}

      <>
        {characterSlice.map((character) => (
          <div key={character.id}>
            <h3>{character.name}</h3>
            <h3>{character.status}</h3>
            <h3>{character.species}</h3>

            {/* 👇 Solo admin ve Delete y Edit */}
            {isAdmin && (
              <>
                <button
                  onClick={() => dispatch(deleteCharacters(character.id))}
                >
                  Delete character
                </button>
                <button onClick={() => navigate(`/edit/${character.id}`)}>
                  Edit character
                </button>
              </>
            )}
          </div>
        ))}
      </>
    </>
  );
};

export default HomePage;
