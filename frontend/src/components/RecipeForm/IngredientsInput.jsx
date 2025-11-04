// dependencies
import { useState } from "react";

// icons
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { IoMdCloseCircle } from "react-icons/io";

const IngredientsInput = ({ recipeData, setRecipeData }) => {
  const [toggle, setToggle] = useState(false);
  const [currentIngredient, setCurrentIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [disabled, setDisabled] = useState(true);

  const handleChange = (e) => {
    setCurrentIngredient(e.target.value);
  };

  const handleIngredient = () => {
    if (currentIngredient.trim() === "") return;
    const updatedIngredients = [...ingredients, currentIngredient];
    setIngredients(updatedIngredients);
    setDisabled(false);
    setRecipeData({ ...recipeData, ingredients: updatedIngredients });
    setCurrentIngredient("");
  };

  const handleDelete = (index) => {
    const updatedIngredients = ingredients.filter((_, i) => i !== index);
    setIngredients(updatedIngredients);
    setRecipeData({ ...recipeData, ingredients: updatedIngredients });
    if (updatedIngredients.length === 0) {
      setDisabled(true);
      setToggle(false);
    }
  };

  return (
    <div className="relative w-full flex flex-row items-center gap-2">
      <input
        type="text"
        value={currentIngredient}
        onChange={handleChange}
        className="min-w-[100px] flex-1 bg-(--light-gray) py-2 px-3 rounded-full text-(--text) border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Enter ingredient"
      />
      <button
        type="button"
        onClick={handleIngredient}
        className="bg-(--primary) py-2 px-4 rounded-full text-(--white) cursor-pointer"
      >
        Add
      </button>
      <button
        disabled={disabled}
        className="bg-(--primary) py-3 px-4 rounded-full text-(--white) cursor-pointer"
        type="button"
        onClick={() => setToggle(!toggle)}
      >
        {toggle ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </button>
      {toggle && (
        <div className="w-full absolute top-14 px-3 py-2 bg-(--white) rounded-xl border-2 border-(--primary) flex flex-col items-start gap-2">
          {ingredients &&
            ingredients.map((ing, i) => (
              <div
                className="w-full flex flex-row items-center justify-between"
                key={i}
              >
                <p className="">{ing}</p>
                <IoMdCloseCircle
                  className="text-2xl text-(--primary) cursor-pointer"
                  onClick={() => handleDelete(i)}
                />
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default IngredientsInput;
