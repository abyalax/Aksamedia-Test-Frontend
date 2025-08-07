import type { IUser } from "@/api/user/type";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type TStatusSession = "authenticated" | "authenticating" | "unauthenticated" | "loading";

interface User extends IUser {
  preference?: "dark" | "light" | "system";
}

export interface ISession {
  user: User | undefined;
  status: TStatusSession;
}

export interface ISessionStores {
  session: ISession;
  setSession: (session: ISession) => void;
  setUser: (user: IUser) => void;
  setPreference: (preference: "dark" | "light" | "system") => void;
  setStatus: (status: TStatusSession) => void;
  setRemoved: () => void;
}

export const useSessionStore = create<ISessionStores>()(
  devtools(
    persist(
      immer((set) => ({
        session: {
          status: "unauthenticated",
          access_token: undefined,
          refresh_token: undefined,
          user: undefined,
        },
        setSession: (session: ISession) => {
          set((s) => {
            s.session = session;
          });
        },
        setUser: (user: IUser | User) => {
          set((s) => {
            s.session.user = user;
          });
        },
        setPreference: (preference: "dark" | "light" | "system") => {
          set((s) => {
            if (s.session.user) {
              s.session.user.preference = preference;
            }
          });
        },
        setStatus: (status: TStatusSession) => {
          set((s) => {
            s.session.status = status;
          });
        },
        setRemoved: () => {
          set((s) => {
            s.session = {
              user: undefined,
              status: "unauthenticated",
            };
          });
        },
      })),
      {
        name: "SessionState",
        partialize: (state) => ({
          session: {
            status: state.session.status,
            user: state.session.user,
          },
        }),
      }
    ),
    { name: "SessionStore" }
  )
);
