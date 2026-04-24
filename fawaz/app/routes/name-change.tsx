import { useState, type ChangeEvent } from "react";

function NameChange() {
    const [name, setName] = useState("your name...");
    const [quantity, setQuantity] = useState(1);
    const [product, setProduct] = useState("skateboard");
    const [car, setCar] = useState("tesla");


    function handleNamechange(event: React.ChangeEvent<HTMLInputElement>) {
        setName(event.target.value);
    }

    function handleQuantitychange(event: ChangeEvent<HTMLInputElement>) {
        setQuantity(Number(event.target.value));
    }

    function handleProductchange(event: ChangeEvent<HTMLInputElement>) {
        setProduct(event.target.value);
        }

        function handleCarchange(event: ChangeEvent<HTMLInputElement>) {
            setCar(event.target.value);
    }

    return (
        <div>
        <input value={name} onChange={handleNamechange} className="border-2 border-gray-300 rounded-md p-2" />
        <p> {name}</p>

            <input value={quantity} onChange={handleQuantitychange} type="number" className="border-2 border-gray-300 rounded-md p-2" />
            <p> Quantity: {quantity}</p>

            <input value={product} onChange={handleProductchange} className="border-2 border-gray-300 rounded-md p-2"/>
            <p> Product: {product}</p>

            <input value={car} onChange={handleCarchange} className="border-2 border-gray-300 rounded-md p-2"/>
            <p> Car: {car}</p>
        </div>
    );
}

export default function NameChangePage() {
    return <NameChange />;
}