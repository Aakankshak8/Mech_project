import React, { useState } from "react";

export default function PartDashboard() {
  const [part, setPart] = useState({
    name: "",
    type: "",
    diameter: "",
    length: "",
    material: "",
    quantity: "",
    price: "",
  });

  const [partsList, setPartsList] = useState([]);

  const partImages = {
    Pipe: "https://cdn-icons-png.flaticon.com/512/4779/4779187.png",
    Socket: "https://cdn-icons-png.flaticon.com/512/3226/3226483.png",
    Flange: "https://cdn-icons-png.flaticon.com/512/2831/2831046.png",
    Elbow: "https://cdn-icons-png.flaticon.com/512/2844/2844368.png",
    "Tee Joint": "https://cdn-icons-png.flaticon.com/512/2844/2844375.png",
    Bolt: "https://cdn-icons-png.flaticon.com/512/1828/1828746.png",
    Nut: "https://cdn-icons-png.flaticon.com/512/1828/1828748.png",
    Washer: "https://cdn-icons-png.flaticon.com/512/11435/11435234.png",
    Clamp: "https://cdn-icons-png.flaticon.com/512/4796/4796194.png",
  };

  const handleChange = (e) => {
    setPart({ ...part, [e.target.name]: e.target.value });
  };

  const handleAddPart = (e) => {
    e.preventDefault();

    if (!part.name || !part.type || !part.quantity || !part.price) {
      alert("Please fill all required fields!");
      return;
    }

    const quantity = Number(part.quantity);
    const price = Number(part.price);
    const totalCost = quantity * price;

    const newPart = {
      ...part,
      quantity,
      price,
      totalCost,
      image: partImages[part.type] || "",
    };

    setPartsList([...partsList, newPart]);
    setPart({
      name: "",
      type: "",
      diameter: "",
      length: "",
      material: "",
      quantity: "",
      price: "",
    });
  };

  const totalBOM = partsList.reduce((acc, p) => acc + p.totalCost, 0);

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", fontFamily: "Poppins" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#007bff" }}>
        CAD Part Parameter Dashboard with BOM Calculation
      </h2>

      <form
        onSubmit={handleAddPart}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "15px",
          background: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Part Name"
          value={part.name}
          onChange={handleChange}
          required
        />

        <select name="type" value={part.type} onChange={handleChange} required>
          <option value="">Select Part Type</option>
          <option>Pipe</option>
          <option>Socket</option>
          <option>Flange</option>
          <option>Elbow</option>
          <option>Tee Joint</option>
          <option>Bolt</option>
          <option>Nut</option>
          <option>Washer</option>
          <option>Clamp</option>
        </select>

        <input
          type="number"
          name="diameter"
          placeholder="Diameter (mm)"
          value={part.diameter}
          onChange={handleChange}
        />
        <input
          type="number"
          name="length"
          placeholder="Length (mm)"
          value={part.length}
          onChange={handleChange}
        />

        <input
          type="text"
          name="material"
          placeholder="Material"
          value={part.material}
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={part.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price per unit ($)"
          value={part.price}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{
            gridColumn: "span 2",
            background: "#007bff",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Part
        </button>
      </form>

      {partsList.length > 0 && (
        <>
          <h3 style={{ marginTop: "30px", color: "#333" }}>Parts List</h3>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "15px",
              textAlign: "center",
            }}
          >
            <thead>
              <tr style={{ background: "#007bff", color: "white" }}>
                <th>Image</th>
                <th>Part Name</th>
                <th>Type</th>
                <th>Diameter (mm)</th>
                <th>Length (mm)</th>
                <th>Material</th>
                <th>Quantity</th>
                <th>Price/Unit ($)</th>
                <th>Total Price ($)</th>
              </tr>
            </thead>
            <tbody>
              {partsList.map((p, index) => (
                <tr
                  key={index}
                  style={{
                    background: index % 2 ? "#f2f2f2" : "white",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <td>
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.type}
                        style={{ width: "40px", height: "40px" }}
                      />
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>{p.type}</td>
                  <td>{p.diameter}</td>
                  <td>{p.length}</td>
                  <td>{p.material}</td>
                  <td>{p.quantity}</td>
                  <td>{p.price}</td>
                  <td>${p.totalCost}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3
            style={{
              textAlign: "right",
              marginTop: "20px",
              color: "#333",
              background: "#e3f2fd",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            Total BOM Cost: ${totalBOM.toFixed(2)}
          </h3>
        </>
      )}

      
     
    </div>
  );
}
