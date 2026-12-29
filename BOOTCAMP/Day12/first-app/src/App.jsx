function Event(){
  function display(){
    alert("Welcome to react");
  }
  return(
    <div>
      <h1> Event handling Example</h1>
      <button onclick = {display}> click me</button>
      </div>
  );
}
export default Event;