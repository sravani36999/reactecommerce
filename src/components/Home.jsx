import React, { useEffect, useState } from 'react';

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://dummyjson.com/products?limit=200");
      const result = await response.json();
      console.log(result.products);
      setData(result.products);
    };

    fetchData(); // ✅ call the function
  }, []);

  return (
    <>
    <div style={{padding: '0 50px 100px 50px'}}> 
      <h1 style={{textAlign: 'center'}}>Product List</h1>
       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {data.map((item) => (
          <div key={item.id} style={{ border: '1px solid gray', padding: '10px', width: '200px' }}>
            <img src={item.thumbnail} alt={item.title} width="100%" />
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
      </div>
    </>
  );
};

export default Home;
