import "./header.css";

export default function Header() {
  return (
    <div className="header">
      <div className="headerTitles">
        <span className="headerTitleSm">Your adventures, our stories</span>
        <span className="headerTitleLg">Wanderlust Diaries</span>
      </div>
      <img
        className="headerImg"
        src="https://images.pexels.com/photos/147411/italy-mountains-dawn-daybreak-147411.jpeg"
        alt="Nature"
      />
    </div>
  );
}