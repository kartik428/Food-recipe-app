import { useState } from "react";
import "./App.css";
import Search from "../components/Search";
import FoodList from "../components/FoodList";
import Navbar from "../components/Navbar";
import Container from "../components/Container";
import InnerContainer from "../components/InnerContainer";
import FoodDetails from "../components/FoodDetails";

function App() {
  const [foodData, setFoodData] = useState([]);
  const [foodId, setFoodId] = useState("642583");
  return (
    <>
      <Navbar />
      <Search foodData={foodData} setFoodData={setFoodData} />
      <Container>
        <InnerContainer>
          <FoodList setFoodId={setFoodId} foodData={foodData} />
        </InnerContainer>
        <InnerContainer>
        <FoodDetails foodId={foodId}  setFoodId={setFoodId}  />
        </InnerContainer>
      </Container>
    </>
  );
}

export default App;
