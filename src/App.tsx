import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Pets from './components/Pets'
import MovieCard from './components/MovieCard'
import FavMovieCard from './components/FavMovieCard'
import PetCard from './components/PetCard'
import HobbyList from './components/HobbyList'





// 🌟 Simple component for showing hobbies



function App() {
  // 🎯 JSX with variables - the magic starts here!
  const studentName = 'Future React Developer'
  const currentYear = new Date().getFullYear()
  const welcomeMessage = 'Welcome to your first React adventure!'
  const excitementLevel = '💯'

  return (
    <>
      
      <h1>🎉 Welcome to Teach2Give Month 2</h1>

      {/* 🎨 TSX with variables - See how we use {} to put JavaScript in HTML! */}
      {/* <div className="card">
        <h2>✨ JSX Templating Magic</h2>
        <p>{welcomeMessage}</p>
        <p>Hello there, {studentName}! {excitementLevel}</p>
        <p>It's {currentYear} and you're learning React!</p>
        <p>2 + 2 = {2 + 2} (Yes, we can do math in TSX!)</p>
      </div> */}



      {/* ⭐Favorite Movies */}
      <div className="card" style={{ border: '2px solid #3fdf39ff' }}>
        <h2>💖 My Favorite Movies</h2>
        
        {/*  movie cards here! */}
        <FavMovieCard 
          title="Mr Robot" 
          genre="Thriller/Drama" 
          year={2020} 
          emoji="😴" 
        />
        <FavMovieCard 
          title="Strike Back" 
          genre="Thriller/Drama" 
          year={2019} 
          emoji="🏠" 
        />
        <FavMovieCard 
          title="The Night Ahent" 
          genre="Animation/Fantasy" 
          year={2020} 
          emoji="🐉" 
        />

      </div>


            {/* Pets */}
      <div className="card" style={{
      display: 'grid',
      margin: '10px',
      gridTemplateColumns: 'repeat(5, 1fr)', 
      gap: '15px', 
      padding: '20px',
      border: '2px solid #ff0000ff',
      borderRadius: '10px',
      backgroundColor: '#f0fff0',
      color: '#000'
    }} >
        <h2  style={{ gridColumn: '1 / span 5', textAlign: 'center', marginBottom: '10px', border: '2px solid #3fdf39ff', borderRadius: '15px'  }} >Pet</h2>
        <Pets name="Cat" type="animal" demo="🐈" />
        <Pets name="Dog" type="animal" demo="🐕" />
        <Pets name="Cow" type="mamal" demo="🐄" />
        <Pets name="Dog" type="animal" demo="🐕" />
        <Pets name="Cow" type="mamal" demo="🐄" />
      </div>






    <div className="card" style={{
      display: 'grid',
      margin: '10px',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '15px',
      padding: '20px',
      border: '2px solid red', // Main container red border
      borderRadius: '10px',
      backgroundColor: '#f0fff0',
      color: '#000'
    }} >
        <h2 style={{ gridColumn: '1 / span 5', textAlign: 'center', marginBottom: '10px', border: '2px solid green', borderRadius: '15px' }}>Pets</h2>

        {/* Use the Pets component without extra style props */}
        <Pets name="Cat" type="Feline" demo="🐈" />
        <Pets name="Dog" type="Canine" demo="🐕" />
        <Pets name="Cow" type="Bovine" demo="🐄" />
        <Pets name="Rabbit" type="Lagomorph" demo="🐇" />
        <Pets name="Turtle" type="Reptile" demo="🐢" />
    </div>
  





      {/* Hobby */}
      {/* <div className="card">
        <HobbyList />
      </div> */}

      <div className="card" style={{ backgroundColor: '#fff3cd', color: '#000', border: '2px solid #ffc107', borderRadius: '10px' }}>
        <h2>🎮 Lets play FIFA and see who is the real G</h2>


        {/* ... (rest of the instructions) ... */}
      </div>

    </>
  )
}

export default App;

