import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonText,
  IonCard,
  IonCardContent,
} from "@ionic/react";
import { logOutOutline } from "ionicons/icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Home: React.FC = () => {
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
      alert("Could not log out");
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Pacelink Runner</IonTitle>
          <IonButton slot="end" fill="clear" onClick={handleLogout}>
            <IonIcon icon={logOutOutline} />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonText>
          <h2>Community feed</h2>
        </IonText>

        {/* Example community cards – keep or replace with your fancy version */}
        <IonCard>
          <IonCardContent>
            <IonText>
              <h3>Anne</h3>
              <p>5.2 km • 32:14 — Evening run around the river. Felt great!</p>
            </IonText>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardContent>
            <IonText>
              <h3>Mike</h3>
              <p>3.0 km • 19:50 — Quick tempo run before dinner.</p>
            </IonText>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
