import CommentBox from "./CommentBox";
import Report from "./Report";
import Login from "./Login";

export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>CSC337 Assignment 4: Security Demo</h1>
      <CommentBox />
      <Report />
      <Login />
    </main>
  );
}
