import { useEffect } from "react";
import { useSessionStore } from "@/stores/use-session";
import { useNavigate } from "react-router-dom";

const SessionProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const session = useSessionStore((s) => s.session);
  const setStatus = useSessionStore((s) => s.setStatus);
  const navigate = useNavigate();

  useEffect(() => {
    if (!session || session.status === "unauthenticated") {
      navigate("/auth/login");
      return;
    }
  }, [navigate, session, session.status, setStatus]);

  return children;
};

export default SessionProvider;

