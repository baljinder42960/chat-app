import { useMemo, useState } from "react";
import { KeyRound, Link2, Lock, MessageCircle, UserRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { joinRoom } from "../store/authSlice.js";

function randomRoomId() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function AuthPage() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const queryRoomId = useMemo(() => new URLSearchParams(window.location.search).get("room") || "", []);
  const [form, setForm] = useState({
    name: "",
    roomId: queryRoomId || randomRoomId(),
    password: ""
  });

  const inviteLink = `${window.location.origin}/join?room=${encodeURIComponent(form.roomId || "")}`;

  const submit = async (event) => {
    event.preventDefault();
    await dispatch(joinRoom(form));
  };

  return (
    <main className="min-h-screen bg-[#111b21] text-[#e9edef]">
      <div className="mx-auto grid min-h-screen max-w-6xl lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex flex-col justify-between px-6 py-8 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-[#0b141a]">
              <MessageCircle size={25} />
            </span>
            <div>
              <p className="text-lg font-semibold">ChatRoom</p>
              <p className="text-xs text-[#aebac1]">Private room chat</p>
            </div>
          </div>

          <div className="my-12 max-w-xl">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Start a private chat with one person.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-[#aebac1]">
              Create a room ID and password, share the link, and the second person can join the same private conversation.
            </p>
          </div>

          <div className="hidden rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm text-[#aebac1] sm:block">
            Only two people can enter a room. A third person will be blocked until the server restarts.
          </div>
        </section>

        <section className="flex items-center justify-center px-6 pb-8 sm:px-10 lg:py-10">
          <form onSubmit={submit} className="w-full max-w-md rounded-lg bg-[#202c33] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] sm:p-6">
            <div className="mb-6">
              <p className="text-sm font-medium text-[#25d366]">Join room</p>
              <h2 className="mt-1 text-2xl font-semibold">Enter chat details</h2>
            </div>

            <label className="mb-4 block text-sm font-medium text-[#d1d7db]">
              Your name
              <span className="mt-2 flex items-center gap-3 rounded-md bg-[#111b21] px-3 py-3">
                <UserRound size={18} className="text-[#8696a0]" />
                <input
                  className="w-full bg-transparent outline-none placeholder:text-[#667781]"
                  placeholder="Example: Rahul"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  required
                />
              </span>
            </label>

            <label className="mb-4 block text-sm font-medium text-[#d1d7db]">
              Room ID
              <span className="mt-2 flex items-center gap-3 rounded-md bg-[#111b21] px-3 py-3">
                <KeyRound size={18} className="text-[#8696a0]" />
                <input
                  className="w-full bg-transparent uppercase outline-none placeholder:text-[#667781]"
                  placeholder="Example: FRIENDS1"
                  value={form.roomId}
                  onChange={(event) => setForm({ ...form, roomId: event.target.value.toUpperCase() })}
                  required
                />
              </span>
            </label>

            <label className="mb-5 block text-sm font-medium text-[#d1d7db]">
              Room password
              <span className="mt-2 flex items-center gap-3 rounded-md bg-[#111b21] px-3 py-3">
                <Lock size={18} className="text-[#8696a0]" />
                <input
                  type="password"
                  className="w-full bg-transparent outline-none placeholder:text-[#667781]"
                  placeholder="Create or enter password"
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  required
                />
              </span>
            </label>

            <div className="mb-5 rounded-md border border-[#2a3942] bg-[#111b21] p-3 text-xs text-[#aebac1]">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[#e9edef]">
                <Link2 size={15} />
                Share link
              </div>
              <p className="break-all">{inviteLink}</p>
            </div>

            {error && <p className="mb-4 rounded-md bg-[#3b111b] p-3 text-sm text-[#ffb4c2]">{error}</p>}

            <button
              className="w-full rounded-md bg-[#25d366] px-4 py-3 font-semibold text-[#0b141a] transition hover:bg-[#20bd5a] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Joining..." : "Start chat"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
