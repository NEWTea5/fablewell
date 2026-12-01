function StoryCard({ title, genre, summary }){
    return(
        <div className="col-12 col-md-6 col-lg-4">
            <div className="card story-card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <h4 className="h5 card-title fw-bold mb-0">{title}</h4>
                        <span className="badge bg-dark">{genre}</span>
                    </div>
                    <p className="card-text flex-grow-1">{summary}</p>
                    <button type="button" className="btn btn-fable btn-sm align-self-start my-2">Read Story</button>
                </div>
            </div>
        </div>
    );
}

export default StoryCard;