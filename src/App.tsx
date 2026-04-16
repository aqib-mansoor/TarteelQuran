import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user, login, logout } = useAuth();

  return (
    <div className="p-10 text-white">
      {user ? (
        <>
          <h1>Welcome {user.name}</h1>
          <button onClick={logout} className="bg-red-500 px-4 py-2">
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={() => login("admin@example.com", "adminPassword123")}
          className="bg-green-500 px-4 py-2"
        >
          Login Test
        </button>
      )}
    </div>
  );
}