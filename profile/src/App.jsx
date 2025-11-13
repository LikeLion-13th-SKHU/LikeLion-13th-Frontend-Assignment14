import UserPage from "./pages/UserPage";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <main className="max-w-3xl mx-auto px-5 pt-16 pb-12">
        <header className="mb-10 text-center">
          <h1 className="text-[52px] font-extrabold tracking-wider text-slate-900">
            유저 프로필 관리
          </h1>
        </header>

        <UserPage />
      </main>
    </div>
  );
}

export default App;