import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StoryCard from "./components/StoryCard";
import StoryForm from "./components/StoryForm";
import StoryReader from "./components/StoryReader";
import AuthForm from "./components/AuthForm";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const STORIES_ENDPOINT = `${API_BASE_URL}/api/stories`;

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePage, setActivePage] = useState("stories");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedStory, setSelectedStory] = useState(null);
  const [editingStory, setEditingStory] = useState(null);
  const [bannerMessage, setBannerMessage] = useState("");

  const [token, setToken] = useState(
    () => localStorage.getItem("fablewell_token") || "",
  );
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("fablewell_user");
    return saved ? JSON.parse(saved) : null;
  });

  const genres = ["All", "Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror"];

  useEffect(() => {
    async function fetchStories() {
      try {
        setLoading(true);
        const response = await fetch(STORIES_ENDPOINT);

        if (!response.ok) {
          throw new Error("Failed to fetch stories from the server.");
        }

        const data = await response.json();
        const formattedStories = data.map((story) => ({
          ...story,
          id: story._id,
        }));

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

  function handleAuthSuccess(user, jwtToken) {
    setCurrentUser(user);
    setToken(jwtToken);
    localStorage.setItem("fablewell_token", jwtToken);
    localStorage.setItem("fablewell_user", JSON.stringify(user));
    setError(null);
    setBannerMessage(`Welcome, ${user.username}! You are now logged in.`);
    setActivePage("stories");
  }

  function handleLogout() {
    setCurrentUser(null);
    setToken("");
    localStorage.removeItem("fablewell_token");
    localStorage.removeItem("fablewell_user");
    setBannerMessage("You have been logged out.");
    setActivePage("stories");
  }

  function handleNavigation(page) {
    if (page === "draft") {
      if (!token) {
        setBannerMessage("Please log in or sign up to write a story.");
        setActivePage("auth");
        return;
      }
      setEditingStory(null);
    }
    setBannerMessage("");
    setActivePage(page);
  }

  function handleOpenReader(story) {
    setSelectedStory(story);
    setBannerMessage("");
    setActivePage("read");
  }

  function handleStartEditing(story) {
    if (!token) {
      setBannerMessage("Please log in to edit stories.");
      setActivePage("auth");
      return;
    }
    setEditingStory(story);
    setBannerMessage("");
    setActivePage("draft");
  }

  async function handleSaveStory(storyData) {
    try {
      if (editingStory) {
        const response = await fetch(`${STORIES_ENDPOINT}/${editingStory.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(storyData),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to update story.");
        }

        const normalizedUpdated = { ...data, id: data._id };
        setStories(
          stories.map((item) =>
            item.id === editingStory.id ? normalizedUpdated : item,
          ),
        );
        setEditingStory(null);
        setBannerMessage("Story updated successfully!");
      } else {
        const response = await fetch(STORIES_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(storyData),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to publish story.");
        }

        const normalizedCreated = { ...data, id: data._id };
        setStories([normalizedCreated, ...stories]);
        setBannerMessage("New Story published to Featured Stories!");
      }

      setError(null);
      setActivePage("stories");
    } catch (err) {
      setError(err.message);
      setActivePage("stories");
    }
  }

  async function handleDeletedStory(id) {
    if (!token) {
      setBannerMessage("Please log in to delete stories.");
      setActivePage("auth");
      return;
    }

    try {
      const response = await fetch(`${STORIES_ENDPOINT}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to delete story.");
      }

      setStories(stories.filter((story) => story.id !== id));
      setBannerMessage("Story deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredStories =
    selectedGenre === "All"
      ? stories
      : stories.filter((story) => story.genre === selectedGenre);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header
        brandName="FableWell"
        activePage={activePage}
        onNavigate={handleNavigation}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main className="container-fluid px-4 px-lg-5 my-5 flex-grow-1">
        {bannerMessage && (
          <div
            className="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            {bannerMessage}
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setBannerMessage("")}
            ></button>
          </div>
        )}

        {activePage === "auth" && (
          <AuthForm
            apiBaseUrl={API_BASE_URL}
            onAuthSuccess={handleAuthSuccess}
            onCancel={() => setActivePage("stories")}
          />
        )}

        {activePage === "stories" && (
          <>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
              <h2 className="h4 fw-bold mb-0">Featured Stories</h2>

              <div className="d-flex flex-wrap gap-1">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    type="button"
                    className={`btn btn-sm ${
                      selectedGenre === genre ? "btn-dark" : "btn-outline-dark"
                    }`}
                    onClick={() => setSelectedGenre(genre)}
                  >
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
                <span className="fw-semibold">
                  Loading stories from archive...
                </span>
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

        {activePage === "draft" && (
          <StoryForm
            onSaveStory={handleSaveStory}
            editingStory={editingStory}
            onCancelEdit={() => {
              setEditingStory(null);
              setActivePage("stories");
            }}
          />
        )}

        {activePage === "read" && selectedStory && (
          <StoryReader
            story={selectedStory}
            onBack={() => setActivePage("stories")}
            onEdit={handleStartEditing}
          />
        )}
      </main>

      <Footer year={2026} siteName="FableWell" />
    </div>
  );
}

export default App;
