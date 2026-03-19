export const Result = ({ user, recentPrompt, gemini, loading, resultData }) => {
    return (<>
        <div className="result">
            <div className="result-title">
                <img src={user} alt="user" />
                <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
                <img src={gemini} alt="gemini" />
                {loading ? (
                    <div className="loader">
                        <hr />
                        <hr />
                        <hr />
                    </div>
                ) : (
                    <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                )}
            </div>
        </div>

    </>)
}