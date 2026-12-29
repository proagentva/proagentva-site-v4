import OwnApps from "./sections/OwnApps";

// Work in progress: the own-apps section only. The rest of the homepage follows
// the brief in claude/website-v4-brief.md in the Project.
export default function App() {
  return (
    <main>
      <div className="wip"><p>Version 4, first piece</p><h1>Our own apps.</h1><span>Scroll slowly</span><i aria-hidden="true" /></div>
      <OwnApps />
      <div className="wip end"><p>The rest of the page comes after this.</p></div>
    </main>
  );
}
