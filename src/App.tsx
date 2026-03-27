import { useState, useEffect, useMemo, useCallback } from "react";
import "./App.css";
import { UserList } from "./pages/UserList";
import { UserDetail } from "./pages/UserDetail";
import type { User, Post, Comment, LoadState } from "./types";

const API = "https://jsonplaceholder.typicode.com";

async function fetchJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

function App() {
  const [usersState, setUsersState] = useState<LoadState<User[]>>({
    status: "idle",
    data: null,
    error: null,
  });
  const [postsState, setPostsState] = useState<LoadState<Post[]>>({
    status: "idle",
    data: null,
    error: null,
  });
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [commentsById, setCommentsById] = useState<
    Record<number, LoadState<Comment[]>>
  >({});

  const users = useMemo(
    () => (usersState.status === "success" ? usersState.data : []),
    [usersState],
  );

  const selectedUser = useMemo(
    () => users.find((u) => u.id === selectedUserId) ?? null,
    [users, selectedUserId],
  );

  // ── load users on mount ────────────────────────────────────────────────────
  const loadUsers = useCallback(() => {
    let cancelled = false;
    (async () => {
      setUsersState({ status: "loading", data: null, error: null });
      try {
        const data = (await fetchJson(`${API}/users`)) as User[];
        if (cancelled) return;
        setUsersState({ status: "success", data, error: null });
        if (data.length > 0) setSelectedUserId((prev) => prev ?? data[0].id);
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : "Unknown error";
        setUsersState({ status: "error", data: null, error: msg });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => loadUsers(), [loadUsers]);

  // ── load posts when selected user changes ──────────────────────────────────
  useEffect(() => {
    if (selectedUserId === null) return;
    let cancelled = false;

    (async () => {
      setPostsState({ status: "loading", data: null, error: null });
      setCommentsById({});
      try {
        const data = (await fetchJson(
          `${API}/posts?userId=${selectedUserId}`,
        )) as Post[];
        if (cancelled) return;
        setPostsState({ status: "success", data, error: null });
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : "Unknown error";
        setPostsState({ status: "error", data: null, error: msg });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [selectedUserId]);

  // ── toggle / lazy-load comments for a post ────────────────────────────────
  function toggleComments(postId: number) {
    const current = commentsById[postId];

    if (current?.status === "success") {
      setCommentsById((prev) => {
        const next = { ...prev };
        delete next[postId];
        return next;
      });
      return;
    }

    if (current?.status === "loading") return;

    setCommentsById((prev) => ({
      ...prev,
      [postId]: { status: "loading", data: null, error: null },
    }));
    (async () => {
      try {
        const data = (await fetchJson(
          `${API}/comments?postId=${postId}`,
        )) as Comment[];
        setCommentsById((prev) => ({
          ...prev,
          [postId]: { status: "success", data, error: null },
        }));
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setCommentsById((prev) => ({
          ...prev,
          [postId]: { status: "error", data: null, error: msg },
        }));
      }
    })();
  }

  return (
    <div
      style={{
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
        background: "#f8fafc",
        color: "#0f1111",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid #ddd",
          position: "sticky",
          top: 0,
          zIndex: 5,
          background: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: "1.1rem",
            letterSpacing: "-0.02em",
          }}
        >
          Users List
        </span>
        <span style={{ fontSize: "0.8rem", color: "#aaa" }}>
          JSONPlaceholder
        </span>
      </header>

      <main
        className="main-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(280px, 1fr) minmax(340px, 1.4fr)",
          gap: 16,
          padding: 16,
          alignItems: "start",
        }}
      >
        <UserList
          usersState={usersState}
          selectedUserId={selectedUserId}
          onSelect={setSelectedUserId}
          onRetry={loadUsers}
        />

        {selectedUser && (
          <UserDetail
            user={selectedUser}
            postsState={postsState}
            commentsById={commentsById}
            onToggleComments={toggleComments}
            onRetryPosts={() => setSelectedUserId((id) => id)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
