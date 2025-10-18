import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

function BotCollection() {
  const [bots, setBots] = useState([]);
  const navigate = useNavigate();

  // Fetch bots from JSON Server
  useEffect(() => {
    fetch("http://localhost:3001/bots")
      .then((res) => res.json())
      .then((data) => setBots(data))
      .catch((err) => console.error("Error fetching bots:", err));
  }, []);

  // Handle deleting a bot
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/bots/${id}`, { method: "DELETE" });
      setBots((prev) => prev.filter((bot) => bot.id !== id));
    } catch (error) {
      console.error("Error deleting bot:", error);
    }
  };

  // Navigate to bot details page
  const handleViewDetails = (id) => {
    navigate(`/bots/${id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🤖 Galactic Bot Collection</h2>
      <div className="row">
        {bots.map((bot) => (
          <div key={bot.id} className="col-md-4 mb-4">
            <Card
              className="shadow-sm h-100"
              style={{ cursor: "pointer" }}
              onClick={() => handleViewDetails(bot.id)}
            >
              <Card.Img
                variant="top"
                src={bot.avatar_url}
                alt={bot.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{bot.name}</Card.Title>
                <Card.Text>
                  Class: {bot.class} <br />
                  ❤️ Health: {bot.health} <br />
                  ⚔️ Damage: {bot.damage}
                </Card.Text>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering details
                    handleDelete(bot.id);
                  }}
                >
                  ❌ Discharge
                </Button>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
export default BotCollection;