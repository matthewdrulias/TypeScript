type Pizza = {
    id: number
    name: string
    price: number
}

type Order = {
    id: number
    pizza: Pizza
    status: "ordered" | "completed"
}

let cashInRegister = 100
let nextOrderId = 1
let nextPizzaId = 0
const orderHistory: Order[] = [];

const menu: Pizza[] = [
    {id: nextPizzaId+=1, name: "Margherita", price: 8 },
    {id: nextPizzaId+=1, name: "Pepperoni", price: 10 },
    {id: nextPizzaId+=1, name: "Hawaiian", price: 10 },
    {id: nextPizzaId+=1, name: "Veggie", price: 9 },
]


function addNewPizza(pizzaObj: Omit<Pizza, "id">): Pizza{
    const newPizza = {
        id: nextPizzaId+=1,
        ...pizzaObj
    }
    menu.push(newPizza);
    return newPizza
}

function placeOrder(pizzaName: string): Order | undefined {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName);
    if(!selectedPizza){
        console.error(`${pizzaName} does not exist in the menu...`)
        return
    }
    cashInRegister += selectedPizza.price;
    const newOrder: Order = { id: nextOrderId++, pizza: selectedPizza, status: "ordered" };
    orderHistory.push(newOrder);
    return newOrder;
}

function completeOrder(orderId: number): Order | undefined {
    const order = orderHistory.find(order => order.id === orderId)
    if(!order){
        console.error(`${orderId} does not exist in the order queue...`)
        return
    }
    order.status = "completed"
    return order
}
function getPizzaDetail(identifier: string | number): Pizza | undefined {
    if (typeof identifier === "string") {
        return menu.find(pizza => pizza.name.toLowerCase() === identifier.toLowerCase())
    } else if (typeof identifier === "number") {
        return menu.find(pizza => pizza.id === identifier)
    } else {
        throw new TypeError("Identifier must be either a string or a number...")
    }
}

addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
addNewPizza({ name: "BBQ Chicken", price: 12 });
addNewPizza({ name: "Spicy Sausage", price: 11 });

placeOrder("Chicken Bacon Ranch");
completeOrder(1)

console.log("Menu:", menu);
console.log("Cash in Register", cashInRegister);
console.log("Order Queue", orderHistory);

