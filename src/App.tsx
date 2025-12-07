import React, { useEffect, useState } from "react";
import {
  IonApp,
  IonRouterOutlet,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route } from "react-router-dom";
import {
  homeOutline,
  listOutline,
  personCircleOutline,
} from "ionicons/icons";
import { setupIonicReact } from "@ionic/react";

import Home from "./pages/Home";
import Tab2 from "./pages/Tab2";
import Tab3 from "./pages/Tab3";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { auth } from "./firebase";
import { onAuthStateChanged, User } from "firebase/auth";

import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "./theme/variables.css";

setupIonicReact();

const Tabs: React.FC = () => (
  <IonTabs>
    <IonRouterOutlet>
      <Route path="/tabs/home" component={Home} exact />
      <Route path="/tabs/runs" component={Tab2} exact />
      <Route path="/tabs/profile" component={Tab3} exact />
      <Route exact path="/tabs">
        <Redirect to="/tabs/home" />
      </Route>
    </IonRouterOutlet>

    <IonTabBar slot="bottom">
      <IonTabButton tab="home" href="/tabs/home">
        <IonIcon icon={homeOutline} />
        <IonLabel>Home</IonLabel>
      </IonTabButton>
      <IonTabButton tab="runs" href="/tabs/runs">
        <IonIcon icon={listOutline} />
        <IonLabel>Runs</IonLabel>
      </IonTabButton>
      <IonTabButton tab="profile" href="/tabs/profile">
        <IonIcon icon={personCircleOutline} />
        <IonLabel>Profile</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  // Just keep auth state in sync, no loading gate
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return () => unsub();
  }, []);

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          {/* Public when not logged in */}
          <Route exact path="/welcome">
            {user ? <Redirect to="/tabs/home" /> : <Welcome />}
          </Route>

          <Route exact path="/login">
            {user ? <Redirect to="/tabs/home" /> : <Login />}
          </Route>

          <Route exact path="/signup">
            {user ? <Redirect to="/tabs/home" /> : <Signup />}
          </Route>

          {/* Protected tabs */}
          <Route path="/tabs">
            {user ? <Tabs /> : <Redirect to="/welcome" />}
          </Route>

          {/* Default route */}
          <Route exact path="/">
            <Redirect to="/welcome" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
