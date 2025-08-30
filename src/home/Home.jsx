// // import { Button } from '@/components/ui/button';
// // import React, { useState } from 'react'

// // export default function Home() {
// //   const  [count, setCount]=useState(0);
// //   const handleCount = () => {
// //     setCount((ccc) => ccc + 1);
// //   }

// //   return (
// //     <div>

// // <h1>{count}{count % 2 ===0? `Even`:`odd`}</h1>
// // <Button onClick={handleCount}>ppppppppp</Button>

// //     </div>
// //   )
// // }



// import { Button } from '@/components/ui/button';
// import { faker } from '@faker-js/faker';

// import React, { useState } from 'react'

// export default function Home() {
//   const [data,setData] = useState([]);
//   const handleAdd  = () => {
//     const fake ={
//       username : faker.internet.username(),
//       avatar : faker.image.avatar(),
//       email : faker.internet.email() 
//     };
//     console.log(fake)
//   }
//   return (
//     <div>
//       <Button onClick={handleAdd}>click</Button>

//     </div>
//   )
// }


// import { useState } from "react";
// import { Button } from "../../components/ui/button.jsx";

// export default function Home() {
//   const [random, setRandom] = useState(0);

//   const handleRandom = () => {
//     // create random number between 1 and 100
//     const num = Math.floor(Math.random() * 100) + 1;
//     setRandom(num);
//   };

//   // decide the message
//   let message = "";
//   if (random > 50) {
//     message = "You are Senior";
//   } else if (random < 20) {
//     message = "You are Junior";
//   } else {
//     message = "You are Regular";
//   }

//   return (
//     <div className="p-5 space-y-4">
//       <h1 className="text-xl font-bold">Random: {random}</h1>
//       <p>{message}</p>
//       <Button onClick={handleRandom}>Generate Random</Button>
//     </div>
//   );
// }






import { useState } from "react";
import { Button } from "../../components/ui/button.jsx";
import { faker } from "@faker-js/faker";

export default function Home() {
  // ------------------ ToggleText ------------------
  const [showHello, setShowHello] = useState(true);

  // ------------------ InputSaver ------------------
  const [inputValue, setInputValue] = useState("");

  // ------------------ ColorBox ------------------
  const [color, setColor] = useState("red");

  // ------------------ Random Number ------------------
  const [random, setRandom] = useState(0);

  // ------------------ Fake Data List ------------------
  const [data, setData] = useState([]);

  // Add fake user
  const handleAdd = () => {
    const fake = {
      id: faker.string.uuid(),
      username: faker.internet.username(),
      avatar: faker.image.avatar(),
      email: faker.internet.email(),
    };
    setData((prev) => [...prev, fake]);
  };

  // Delete user
  const handleDelete = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  // Generate random number
  const handleRandom = () => {
    const num = Math.floor(Math.random() * 100) + 1;
    setRandom(num);
  };

  // Decide random message
  let message = "";
  if (random > 50) {
    message = "You are Senior";
  } else if (random < 20) {
    message = "You are Junior";
  } else {
    message = "You are Regular";
  }

  return (
    <div className="p-6 space-y-10">
      {/* ------------------ ToggleText ------------------ */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">ToggleText</h2>
        <p>{showHello ? "Hello World" : "Goodbye World"}</p>
        <Button onClick={() => setShowHello((prev) => !prev)}>
          {showHello ? "Show Goodbye" : "Show Hello"}
        </Button>
      </section>

      {/* ------------------ InputSaver ------------------ */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">InputSaver</h2>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <p>{inputValue ? inputValue : "Input is empty"}</p>
        <Button onClick={() => setInputValue("")}>Clear</Button>
      </section>

      {/* ------------------ ColorBox ------------------ */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">ColorBox</h2>
        <div
          className="w-32 h-32 rounded shadow"
          style={{ backgroundColor: color }}
        ></div>
        <div className="space-x-2">
          <Button onClick={() => setColor("red")}>Red</Button>
          <Button onClick={() => setColor("green")}>Green</Button>
          <Button onClick={() => setColor("blue")}>Blue</Button>
        </div>
        <input
          type="text"
          placeholder="Type color or hex"
          onChange={(e) => setColor(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </section>

      {/* ------------------ Random Number ------------------ */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Random Number</h2>
        <p>Random: {random}</p>
        <p>{message}</p>
        <Button onClick={handleRandom}>Generate Random</Button>
      </section>

      {/* ------------------ Fake Data List ------------------ */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Fake Data List</h2>
        <Button onClick={handleAdd}>Add Fake User</Button>
        <div className="space-y-2">
          {data.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between border p-2 rounded"
            >
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold">{user.username}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
              <Button
                variant="destructive"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
