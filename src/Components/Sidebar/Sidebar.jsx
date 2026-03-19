import "./Sidebar.css";
import { useContext, useState } from "react";
import { Context } from "../../Context/Context";
import { Recent } from "./Recent";
import { IoMenu, IoSettingsOutline } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { TbHelp } from "react-icons/tb";
import { MdOutlineHistory } from "react-icons/md";

export const Sidebar = () => {
  const [extended, setExtended] = useState(true);
  const { onSent, prevPrompt, setRecentPrompt, newChat, isDark } =
    useContext(Context);
  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };
  return (
    <div className={isDark ? "sidebar bgdark" : "sidebar"}>
      <div className="top">
        <IoMenu className="menu" onClick={() => setExtended(!extended)} />
        <div onClick={() => newChat()} className="new-chat">
          <IoMdAdd className="add" />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended ? (
          <Recent prevPrompt={prevPrompt} loadPrompt={loadPrompt} />
        ) : null}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <TbHelp className="icon" />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <MdOutlineHistory className="icon" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <IoSettingsOutline className="icon" />
          {extended ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
};
