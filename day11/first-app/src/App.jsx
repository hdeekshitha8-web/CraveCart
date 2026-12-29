function Great(props) {
  return (
    <>
      <h1>name = {props.name}</h1>
      <h2>dept = {props.dept}</h2>
    </>
  );
}

function App() {
  return <Great name="dhrithi" dept="AIML" />;
}

export default App;
