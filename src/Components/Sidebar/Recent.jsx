import { IoChatbubbleOutline } from "react-icons/io5";

export const Recent = ({ prevPrompt, loadPrompt }) => {
  return (
    <div className="recent">
      <p className="recent-title">Recent</p>
      {prevPrompt.map((curPrompt, index) => {
        return (
          <div
            onClick={() => loadPrompt(curPrompt)}
            key={index}
            className="recent-entry"
          >
            <IoChatbubbleOutline className="chat" />
            <p>{curPrompt.slice(0, 18)}...</p>
          </div>
        );
      })}
    </div>
  );
};
