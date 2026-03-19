import "./Main.css";
import user from "../../assets/user.webp";
import gemini from "../../assets/gemini.webp";
import { useContext } from "react";
import { Context } from "../../Context/Context";
import { Card } from "./Card";
import { Result } from "./Result";
import { MdDarkMode, MdSunny } from "react-icons/md";
import { IoChatbubbleOutline, IoCodeSlashOutline, IoCompassOutline, IoSend } from "react-icons/io5";
import { FaMicrophone, FaRegLightbulb } from "react-icons/fa";
import { GrGallery } from "react-icons/gr";

export const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
    isDark, setIsDark
  } = useContext(Context);
  return (<>
    <div className={isDark ? 'main dark' : 'main'}>
      <div className="nav">
        <p>Gemini Ai</p>
        <div className="icons">
          <img src={user} alt="user" />
          {isDark ? <MdSunny className="mode" onClick={() => setIsDark(!isDark)} /> : < MdDarkMode className="mode" onClick={() => setIsDark(!isDark)} />}
        </div>
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Dev.</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              <Card
                text={
                  "Suggest beautiful places to see on an upcoming road trip"
                }
                img={<IoCompassOutline className="icon" />}
              />
              <Card
                text={"Briefly summarize this concept: urban planning"}
                img={<FaRegLightbulb className="icon" />}
              />
              <Card
                text={"Brainstorm team bonding activities for our work retreat"}
                img={<IoChatbubbleOutline className="icon" />}
              />
              <Card
                text={"Tell me about React js and React native"}
                img={< IoCodeSlashOutline className="icon" />}
              />
            </div>
          </>
        ) : (
          <Result
            user={user}
            recentPrompt={recentPrompt}
            gemini={gemini}
            loading={loading}
            resultData={resultData}
          />
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter a prompt here..."
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
              }}
            />
            <div>
              <GrGallery className="icon" />
              <FaMicrophone className="icon" />
              {input ? (
                <IoSend className="icon" onClick={() => {
                  onSent();
                }} />

              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Your privacy and Gemini Apps
          </p>
        </div>
      </div>
    </div></>
  );
};
