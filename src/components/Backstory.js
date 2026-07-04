import React from "react";

function Backstory() {
  return (
    <section className="backstory">
      <div className="backstory-content">
        <div className="backstory-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam voluptua. At vero eos et accusam et justo duo dolores
            et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est
            Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur
            sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore
            et dolore magna aliquyam erat, sed diam voluptua. At vero eos et
            accusam.
          </p>
        </div>
        <div className="backstory-image">
          <img src="images/little-lemon-1.jpg" alt="" className="img1" />
          <img src="images/little-lemon-3.jpg" alt="" className="img2" />
        </div>
      </div>
    </section>
  );
}

export default Backstory;
