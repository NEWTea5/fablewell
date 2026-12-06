import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StoryCard from './components/StoryCard';
import StoryForm from './components/StoryForm';
import StoryReader from './components/StoryReader';

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePage, setActivePage] = useState('stories');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedStory, setSelectedStory] = useState(null);
  const [editingStory, setEditingStory] = useState(null);
  const [bannerMessage, setBannerMessage] = useState('');

  const genres = ['All', 'Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Horror'];

  useEffect(() => {
    const storyGenres = ['Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Horror'];

    async function fetchStories() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');

        if (!response.ok) {
          throw new Error('Failed to fetch stories from the server.');
        }

        const data = await response.json();

        const formattedStories = data.map((story, index) => {
          const fullText = story.body.charAt(0).toUpperCase() + story.body.slice(1);
          return {
            id: story.id,
            title: story.title.charAt(0).toUpperCase() + story.title.slice(1, 28),
            genre: storyGenres[index % storyGenres.length],
            summary: fullText.slice(0, 110) + '...',
            fullText,
          };
        });

        setStories(formattedStories);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStories();
  }, []);

function handleNavigation(page) {
  if (page === 'draft') {
    setEditingStory(null);
  }
  setBannerMessage('');
  setActivePage(page);
}

function handleOpenReader(story) {
  setSelectedStory(story);
  setBannerMessage('');
  setActivePage('read');
}

function handleStartEditing(story) {
  setEditingStory(story);
  setBannerMessage('');
  setActivePage('draft');
}

async function handleSaveStory(storyData){
  if (editingStory) {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${editingStory.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(storyData),
    });

    setStories(
      stories.map((item) => 
        item.id === editingStory.id ? { ...item, ...storyData } : item
      )
    );
    setEditingStory(null);
    setBannerMessage('Story updated successfully!');
  } else {
    await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(storyData),
    });

    const createdStory = {
      id: Date.now(),
      ...storyData,
    };
    setStories([createdStory, ...stories]);
    setBannerMessage('New Story published to Featured Stories!');
  }

  setActivePage('stories');
}

async function handleDeletedStory(id) {
  await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: 'DELETE',
  });
  setStories(stories.filter((story) => story.id !== id));
}

const filteredStories = selectedGenre === 'All' ? stories : stories.filter((story) => story.genre === selectedGenre);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header brandName="FableWell"
      activePage={activePage} 
      onNavigate={handleNavigation}
      />

      <main className="container-fluid px-4 px-lg-5 my-5 flex-grow-1">
        {activePage === 'stories' && (
          <>
          {bannerMessage && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              {bannerMessage}
              <button type="button" className="btn-close" aria-label="Close" onClick={() => setBannerMessage('')}></button>
            </div>
          )}

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <h2 className="h4 fw-bold mb-0">Featured Stories</h2>

          <div className="d-flex flex-wrap gap-1">
            {genres.map((genre) => (
              <button key={genre} type="button" className={`btn btn-sm ${ selectedGenre === genre ? 'btn-dark' : 'btn-outline-dark' }`} onClick={() => setSelectedGenre(genre)}>
                {genre}
              </button>
            ))}
          </div>
        </div>

            {loading && (
              <div className="d-flex align-items-center gap-2 my-4">
                <div className="spinner-border text-dark" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <span className="fw-semibold">Loading stories from archive...</span>
              </div>
            )}

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {!loading && !error && filteredStories.length === 0 && (
              <div className="alert alert-warning" role="alert">
                No stories found in <strong>{selectedGenre}</strong> yet.
              </div>
            )}

            {!loading && !error && filteredStories.length > 0 && (
              <div className="row g-3">
                {filteredStories.map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    onRead={handleOpenReader}
                    onEdit={handleStartEditing}
                    onDelete={handleDeletedStory}
                  />
                ))}
              </div>
            )}
          </>
        )}
        
        {activePage === 'draft' && (
          <StoryForm 
          onSaveStory={handleSaveStory}
          editingStory={editingStory}
          onCancelEdit={() => {
            setEditingStory(null);
            setActivePage('stories');}}/>
        )}

        {activePage === 'read' && selectedStory && (
          <StoryReader
            story={selectedStory}
            onBack={() => setActivePage('stories')}
            onEdit={handleStartEditing}
          />
        )}
      </main>

      <Footer year={2026} siteName="FableWell"/>
    </div>
  );
}

export default App;