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
  IonIcon,
} from "@ionic/react";
import { useHistory } from "react-router-dom";
import { pulseOutline } from "ionicons/icons";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const Login: React.FC = () => {
  const history = useHistory();

  const [email, setEmail] = useState("you@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      history.push("/tabs/home");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const goToSignup = () => {
    history.push("/signup");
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
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: "50%",
                    background: "#157a99",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <IonIcon
                    icon={pulseOutline}
                    style={{ fontSize: 32, color: "white" }}
                  />
                </div>
                <IonText>
                  <h2 style={{ margin: 0 }}>Welcome Back</h2>
                  <p style={{ margin: "4px 0 0", color: "#6b7280" }}>
                    Log in to continue tracking your runs.
                  </p>
                </IonText>
              </div>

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

              <div
                style={{
                  marginTop: 8,
                  textAlign: "right",
                  fontSize: 13,
                  color: "#157a99",
                }}
              >
                Forgot password?
              </div>

              <IonButton
                expand="block"
                className="ion-margin-top"
                onClick={handleLogin}
                disabled={loading}
              >
                {loading ? "Logging in…" : "Login"}
              </IonButton>

              <div
                style={{
                  textAlign: "center",
                  marginTop: 12,
                  fontSize: 14,
                  color: "#6b7280",
                }}
              >
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={goToSignup}
                  style={{
                    color: "#157a99",
                    fontWeight: 600,
                    border: "none",
                    background: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  Sign Up
                </button>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
