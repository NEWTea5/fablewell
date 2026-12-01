import { useState } from 'react';

function StoryForm({ onAddStory}) {
    const [title, setTitle] = useState('');
    const [genre, setGenre] = useState('Fantasy');
    const [summary, setSummary] = useState('');

    function handleSubmit(event){
        event.preventDefault();
        if (!title.trim() || !summary.trim()) return;

        onAddStory({ title, genre, summary });
        setTitle('');
        setGenre('Fantasy');
        setSummary('');
    }

    return(
        <div className="card story-card shadow-sm p-4">
            <h3 className="h5 fw-bold mb-3">Publish a Story</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="storyTitle" className="form-label fw-semibold"> Story Title
                    </label>
                    <input type="text" id="storyTitle" className="form-control" placeholder="e.g., The Clockwork Lantern" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="storyGenre" className="form-label fw-semibold">
                        Genre
                    </label>
                    <select id="storyGenre" className="form-select" value={genre} onChange={(e) => setGenre(e.target.value)}>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Mystery">Mystery</option>
                        <option value="Romance">Romance</option>
                        <option value="Horror">Horror</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="storySummary" className="form-label fw-semibold">Short Summary</label>
                    <textarea id="storySummary" className="form-control" rows="3" placeholder="Write a brief hook for readers..." value={summary} onChange={(e) => setSummary(e.target.value)} required ></textarea>
                </div>

                <button type="submit" className="btn btn-fable w-100 fw-semibold">Add Story</button>
            </form>
        </div>
    );
}

export default StoryForm;