import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import CodexHome from "./pages/CodexHome";
import CodexSection from "./pages/Home";

function App() {
  return (
    <Router hook={useHashLocation}>
      <Switch>
        <Route path="/" component={CodexHome} />
        <Route path="/:section" component={CodexSection} />
        <Route component={CodexHome} />
      </Switch>
    </Router>
  );
}

export default App;
