import React, { useState } from "react";
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardContent,
  IonInput,
  IonItem,
  IonLabel,
  IonButton,
  IonText,
} from "@ionic/react";
import { useHistory } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const Signup: React.FC = () => {
  const history = useHistory();

  const [email, setEmail] = useState("you@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      history.push("/tabs/home");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Sign up failed.");
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => {
    history.push("/login");
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" fullscreen>
        <div
          style={{
            maxWidth: 420,
            margin: "0 auto",
            minHeight: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <IonCard
            style={{
              width: "100%",
              borderRadius: 24,
              boxShadow: "0 14px 30px rgba(15,23,42,0.18)",
            }}
          >
            <IonCardContent>
              <IonText>
                <h2 style={{ textAlign: "center", marginBottom: 16 }}>
                  Create Account
                </h2>
              </IonText>

              <IonItem lines="full">
                <IonLabel position="stacked">Email</IonLabel>
                <IonInput
                  type="email"
                  value={email}
                  onIonChange={(e) => setEmail(e.detail.value || "")}
                  placeholder="your@email.com"
                />
              </IonItem>

              <IonItem lines="full">
                <IonLabel position="stacked">Password</IonLabel>
                <IonInput
                  type="password"
                  value={password}
                  onIonChange={(e) => setPassword(e.detail.value || "")}
                  placeholder="••••••••"
                />
              </IonItem>

              <IonButton
                expand="block"
                className="ion-margin-top"
                onClick={handleSignup}
                disabled={loading}
              >
                {loading ? "Creating account…" : "Sign Up"}
              </IonButton>

              <div
                style={{
                  textAlign: "center",
                  marginTop: 12,
                  fontSize: 14,
                  color: "#6b7280",
                }}
              >
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={goToLogin}
                  style={{
                    color: "#157a99",
                    fontWeight: 600,
                    border: "none",
                    background: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  Log In
                </button>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Signup;
