import DessertsList from "./components/DessertsList";

const topDesserts = [
  {
    id: "1",
    name: "Tiramisu",
    calories: 400,
    description: "The best tiramisu in town",
    image:
      "https://i.pinimg.com/1200x/b7/46/ee/b746ee2653c180da2c34f6cfb3df2570.jpg",
    price: "$5.00",
  },
  {
    id: "2",
    name: "Lemon Ice Cream",
    calories: 200,
    description: "Mind blowing taste",
    image:
      "https://i.pinimg.com/736x/fe/df/68/fedf68f94f2ff8eed1c779e111ce0e03.jpg",
    price: "$4.50",
  },
  {
    id: "3",
    name: "Chocolate mousse",
    calories: 300,
    description: "Chocolate goodness",
    image:
      "https://i.pinimg.com/736x/4e/77/75/4e7775d548b5954bafe04b7c5ef8e190.jpg",
    price: "$6.00",
  },
  {
    id: "4",
    name: "Cheesecake",
    image:
      "https://i.pinimg.com/736x/4e/77/75/4e7775d548b5954bafe04b7c5ef8e190.jpg",
    calories: 600,
    price: "$8.00",
  },
];

function App() {
  const listItems = topDesserts.map((dessert) => {
    const itemText = `${dessert.name} - ${dessert.price}`;
    return <li>{itemText}</li>;
  });
  return (
    <div>
      <h1>List Top Of Desserts On The Menu </h1>
      <ul>{listItems}</ul>
      <h1>List Of All Desserts Less Than 500 Calories</h1>
      <DessertsList data={topDesserts} />
    </div>
  );
}

export default App;
