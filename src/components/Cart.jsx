


export default function Cart() {


    const items = [ "Headset", "Iphone", "Apple Watch", "Power Bank" ]

  return (
    <>
      <h1> Cart 🛒</h1>
      {items.length > 0 &&  <h2>You have {items.length} items in ur Cart 🛒 </h2> }

      <ul>
        <h2>Products</h2>
        {items.map((item, index) => (
            <li key={index} >
            {item}
            </li>
        ))}
      </ul>
    </>
  )
}
