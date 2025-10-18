import React, { useEffect, useState } from "react";
import { Card, Button } from "react-bootstrap";

function BotArmy() {
  const [army, setArmy] = useState([]);

  // Fetch bots from the army database
  useEffect(() => {
    fetch("http://localhost:3001/army")
      .then((res) => res.json())
      .then((data) => setArmy(data))
      .catch((err) => console.error("Error fetching army:", err));
  }, []);

  // Handle discharge of a bot from the army
  const handleDischarge = async (id) => {
    try {
      await fetch(`http://localhost:3001/army/${id}`, { method: "DELETE" });
      setArmy((prev) => prev.filter((bot) => bot.id !== id));
    } catch (error) {
      console.error("Error discharging bot:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🪖 Your Bot Army</h2>

      {army.length === 0 ? (
        <p className="text-center text-muted">No bots enlisted yet.</p>
      ) : (
        <div className="row">
          {army.map((bot) => (
            <div key={bot.id} className="col-md-4 mb-4">
              <Card className="shadow-sm h-100 text-center">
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
                    onClick={() => handleDischarge(bot.id)}
                  >
                    ❌ Discharge
                  </Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BotArmy;
