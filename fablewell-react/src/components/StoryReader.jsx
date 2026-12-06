function StoryReader({ story, onBack, onEdit }) {
  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <button
            type="button"
            className="btn btn-dark px-3 py-2"
            onClick={onBack}
          >
            &larr; Back to Stories
          </button>

          <button
            type="button"
            className="btn btn-fable px-3 py-2"
            onClick={() => onEdit(story)}
          >
            Edit Story
          </button>
        </div>

        <article
          className="card story-card shadow-sm p-4 p-md-5"
          style={{ backgroundColor: "#FCFBF7", color: "#111814" }}
        >
          <div className="mb-3">
            <span className="badge bg-dark mb-2">{story.genre}</span>
            <h1 className="h2 fw-bold mb-2">{story.title}</h1>
            <p className="fst-italic text-dark mb-0">{story.summary}</p>
          </div>

          <hr className="my-4" />

          <div
            className="fs-5"
            style={{ whiteSpace: "pre-line", lineHeight: "1.85" }}
          >
            {story.fullText || story.summary}
          </div>
        </article>
      </div>
    </div>
  );
}

export default StoryReader;
