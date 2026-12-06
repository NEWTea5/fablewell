import { useState, useEffect } from "react";

function StoryForm({ onSaveStory, editingStory, onCancelEdit }) {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Fantasy");
  const [summary, setSummary] = useState("");
  const [fullText, setFullText] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setStep(1);
    if (editingStory) {
      setTitle(editingStory.title);
      setGenre(editingStory.genre);
      setSummary(editingStory.summary);
      setFullText(editingStory.fullText || editingStory.summary);
      setErrors({});
    } else {
      setTitle("");
      setGenre("Fantasy");
      setSummary("");
      setFullText("");
      setErrors({});
    }
  }, [editingStory]);

  function validateStepOne() {
    const newErrors = {};

    if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters long.";
    }
    if (summary.trim().length < 15) {
      newErrors.summary = "Short summary must be at least 15 characters long.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNextStep(e) {
    e.preventDefault();
    if (validateStepOne()) {
      setErrors({});
      setStep(2);
    }
  }

  async function handleFinalSubmit(e) {
    e.preventDefault();

    if (fullText.trim().length < 30) {
      setErrors({
        fullText: "Full story must be at least 30 characters long.",
      });
      return;
    }

    await onSaveStory({
      title: title.trim(),
      genre,
      summary: summary.trim(),
      fullText: fullText.trim(),
    });
  }

  const wordCount = fullText.trim() ? fullText.trim().split(/\s+/).length : 0;

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        {step === 1 ? (
          <div className="card story-card shadow-sm p-3 p-md-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge bg-dark">
                  Step 1 of 2 &bull; Story Setup
                </span>
              </div>
              <h2 className="h4 fw-bold mb-1">
                {editingStory ? "Edit Story Details" : "Set Up Your Story"}
              </h2>
              <p className="text-dark small mb-4">
                Start with your title, genre, and the summary hook readers will
                see on the feed.
              </p>

              <form onSubmit={handleNextStep} noValidate>
                <div className="row g-3 mb-3">
                  <div className="col-12 col-md-8">
                    <label
                      htmlFor="storyTitle"
                      className="form-label fw-semibold"
                    >
                      Story Title
                    </label>
                    <input
                      type="text"
                      id="storyTitle"
                      className={`form-control ${errors.title ? "is-invalid" : ""}`}
                      placeholder="e.g., The Clockwork Lantern"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                    {errors.title && (
                      <div className="invalid-feedback">{errors.title}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label
                      htmlFor="storyGenre"
                      className="form-label fw-semibold"
                    >
                      Genre
                    </label>
                    <select
                      id="storyGenre"
                      className="form-select"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                    >
                      <option value="Fantasy">Fantasy</option>
                      <option value="Sci-Fi">Sci-Fi</option>
                      <option value="Mystery">Mystery</option>
                      <option value="Romance">Romance</option>
                      <option value="Horror">Horror</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="storySummary"
                    className="form-label fw-semibold"
                  >
                    Short Summary (Shown on Featured Stories Card)
                  </label>
                  <textarea
                    id="storySummary"
                    rows="3"
                    className={`form-control ${errors.summary ? "is-invalid" : ""}`}
                    placeholder="Write a 1-2 sentence hook for readers..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                  ></textarea>
                  {errors.summary && (
                    <div className="invalid-feedback">{errors.summary}</div>
                  )}
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-fable px-4">
                    Continue to Writing Studio &rarr;
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={onCancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div
            className="card shadow-sm border-0 p-3 p-md-5"
            style={{ backgroundColor: "#FCFBF7", color: "#111814" }}
          >
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => setStep(1)}
                >
                  &larr; Back to Story Setup
                </button>

                <span className="badge bg-dark">
                  Step 2 of 2 &bull; {wordCount}{" "}
                  {wordCount === 1 ? "word" : "words"}
                </span>
              </div>

              <div className="mb-3">
                <span className="badge bg-secondary me-2">{genre}</span>
                <h2 className="h3 fw-bold d-inline align-middle">{title}</h2>
              </div>

              <form onSubmit={handleFinalSubmit} noValidate>
                <div className="mb-4">
                  <label
                    htmlFor="storyFullText"
                    className="form-label fw-semibold"
                  >
                    Write Your Story
                  </label>
                  <textarea
                    id="storyFullText"
                    rows="14"
                    className={`form-control fs-5 ${errors.fullText ? "is-invalid" : ""}`}
                    style={{ lineHeight: "1.8", backgroundColor: "#FFFFFF" }}
                    placeholder="Write your story bit by bit... Press Enter for new paragraphs."
                    value={fullText}
                    onChange={(e) => setFullText(e.target.value)}
                  ></textarea>
                  {errors.fullText && (
                    <div className="invalid-feedback">{errors.fullText}</div>
                  )}
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-fable px-4">
                    {editingStory ? "Save Changes" : "Publish Story"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={onCancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StoryForm;
