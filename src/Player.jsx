import players from "./players";

export default function Player() {
  return (
    <>
      {players.map((player) => {
        return (
          <div
            className="card  text-center m-4"
            key={player.id}
            style={{
              width: "18rem",
              boxShadow: "3px 3px 8px 2px black",
              margin: "10px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius:'20px'
            }}
          >
            <div style={{ height: "50%", overflow: "hidden",flex:"1.3" }}>
              <img
                src={player.image}
                style={{borderRadius:'20px 20px 0 0'}}
                className="card-img-top"
                alt="..."
              />
            </div>
            <div style={{flex:"1"}}>
              <div style={{paddingTop:'30px',borderRadius:'20px'}} className="">
                <h2 className="card-title">{player.name}</h2>
                <h5 className="card-text">Age: {player.age}</h5>
                <h5 className="card-text">Team: {player.team}</h5>
                <h5 className="card-text">Nationality: {player.nationality}</h5>
                <h5 className="card-text">
                  Jersey number: {player.jerseyNumber}
                </h5>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
