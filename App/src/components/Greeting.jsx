// Functional component without hooks


function Greeting({name}) {
  
  
  return (
    <div>
      <h1 className="message">{name ? `Hello, ${name}!` : "Hello, there!"}</h1>
      {name && (
        <img className="image-container"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBqHFBnZCIdojI767EvRhBVf8Qo8Oz5pC0Qw&s" 
          alt="Greeting visual"
          style={{ width: '150px', height: '150px', marginTop: '20px' }}
        />
      )}
    </div>
  );
}

export default Greeting