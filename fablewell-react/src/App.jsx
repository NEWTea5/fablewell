import { useState } from 'react';
import Header from './components/header';
import Footer from './components/footer';
import StoryCard from './components/StoryCard';
import StoryForm from './components/StoryForm';

function App() {
  const [stories, setStories] = useState([
    {
      id: 1,
      title: 'The Glass Cartographer',
      genre: 'Fantasy',
      summary: 'A mapmaker discovers her ink draws doorways into forgotten kingdoms.',
    },
    {
      id: 2,
      title: 'Orbit of Quiet Stars',
      genre: 'Sci-Fi',
      summary: 'Two relay engineers decode a century-old signal drifting past Neptune.',
    },
    {
      id: 3,
      title: 'Fog Over Cedar Pier',
      genre: 'Mystery',
      summary: 'Every midnight ferry returns with one extra passenger no one remembers boarding.',
    },
  ])

  function handleAddStory(newStory){
    setStories([{ id: Date.now(), ...newStory }, ...stories]);
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header brandName="FableWell"/>

      <main className="container-fluid px-4 px-lg-5 my-5">
        <div className="row  g-4">
          <div className="col-12 col-lg-8">
            <h2 className="h4 fw-bold mb-3">Featured Stories</h2>
            <div className="row g-3">
              {stories.map((story) => (
                <StoryCard key={story.id} title={story.title} genre={story.genre} summary={story.summary} />
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <StoryForm onAddStory={handleAddStory} />
          </div>
        </div>
      </main>

      <Footer year={2026} siteName="FableWell"/>
    </div>
  );
}

export default App;