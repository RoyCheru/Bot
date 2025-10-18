import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

function BotDetail() {
  const { id } = useParams(); // get the bot id from the URL
  const [bot, setBot] = useState(null);
  const navigate = useNavigate();

  // Fetch the bot details by ID
  useEffect(() => {
    fetch(`http://localhost:3001/bots/${id}`)
      .then((res) => res.json())
      .then((data) => setBot(data))
      .catch((err) => console.error("Error fetching bot:", err));
  }, [id]);


  const handleAddToArmy = async () => {
    try {
      // Check if bot already exists in army to avoid duplicates
      const res = await fetch("http://localhost:3001/army");
      const army = await res.json();

      const alreadyAdded = army.some((b) => b.id === bot.id);
      if (alreadyAdded) {
        alert(`${bot.name} is already enlisted in your army!`);
        return;
      }

      // Add bot to army
      await fetch("http://localhost:3001/army", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bot),
      });

      alert(`${bot.name} has joined your army!`);
      navigate("/army");
    } catch (error) {
      console.error("Error adding to army:", error);
    }
  };

  if (!bot) {
    return <h4 className="text-center mt-5">Loading bot details...</h4>;
  }

  return (
    <div className="container mt-4 d-flex justify-content-center">
      <Card style={{ width: "25rem" }} className="shadow-lg">
        <Card.Img
          variant="top"
          src={bot.avatar_url}
          alt={bot.name}
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body className="text-center">
          <Card.Title>{bot.name}</Card.Title>
          <Card.Text>
            <strong>Class:</strong> {bot.class} <br />
            <strong>Health:</strong> {bot.health} ❤️ <br />
            <strong>Damage:</strong> {bot.damage} ⚔️
          </Card.Text>

          <div className="d-flex justify-content-between mt-3">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              ← Back
            </Button>
            <Button variant="success" onClick={handleAddToArmy}>
              + Add to Army
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default BotDetail;
