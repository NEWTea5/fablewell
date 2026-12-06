function StoryCard({ story, onRead, onEdit, onDelete }){
    return(
        <div className="col-12 col-md-6 col-lg-4">
            <div className="card story-card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <h4 className="h5 card-title fw-bold mb-0">{story.title}</h4>
                        <span className="badge bg-dark">{story.genre}</span>
                    </div>

                    <p className="card-text flex-grow-1">{story.summary}</p>

                    <div className="d-flex flex-warp gap-2 mt-2">
                    <button type="button" className="btn btn-fable btn-sm" onClick={() => onRead(story)}>Read Story</button>
                    
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => onEdit(story)}>Edit</button>

                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => onDelete(story.id)}>Delete</button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default StoryCard;