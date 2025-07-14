

function Foodlist(props){
  const food = props.item;

        const foodlist = food.filter(food => food.type === "Vegetable");
            const displayfood = foodlist.map(food => <li key={food.id}>{food.name} {food.type}</li>);

        return <ol>{displayfood}</ol>
}

export default Foodlist;


 





