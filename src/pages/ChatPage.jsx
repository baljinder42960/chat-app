import { useEffect, useMemo, useRef, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { CheckCheck, Copy, LogOut, Send, Smile, UsersRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "../store/authSlice.js";
import { clearRoom } from "../store/chatSlice.js";
import { useSocket } from "../hooks/useSocket.js";

export default function ChatPage() {
  const dispatch = useDispatch();
  const socket = useSocket();
  const bottomRef = useRef(null);
  const typingTimer = useRef(null);
  const { user } = useSelector((state) => state.auth);
  const { roomId, messages, participants, onlineUserIds, typingUserIds } = useSelector((state) => state.chat);
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [copied, setCopied] = useState(false);

  const otherUser = useMemo(
    () => participants.find((participant) => participant.id !== user.id),
    [participants, user.id]
  );
  const typingNames = typingUserIds
    .filter((id) => id !== user.id)
    .map((id) => participants.find((participant) => participant.id === id)?.name)
    .filter(Boolean);
  const inviteLink = `${window.location.origin}/join?room=${encodeURIComponent(user.roomId || roomId || "")}`;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const sendTyping = (isTyping) => {
    socket?.emit("typing:update", { isTyping });
  };

  const onTextChange = (value) => {
    setText(value);
    sendTyping(Boolean(value.trim()));
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => sendTyping(false), 900);
  };

  const send = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    socket?.emit("message:send", { text: text.trim() });
    setText("");
    setShowEmoji(false);
    sendTyping(false);
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const leave = () => {
    dispatch(clearRoom());
    dispatch(signOut());
  };

  return (
    <main className="flex h-screen bg-[#111b21] text-[#e9edef]">
      <section className="mx-auto flex h-full w-full max-w-5xl flex-col border-x border-[#2a3942] bg-[#0b141a]">
        <header className="flex h-16 shrink-0 items-center gap-3 bg-[#202c33] px-3 sm:px-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25d366] font-bold text-[#0b141a]">
            {(otherUser?.name || "R").slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-semibold">{otherUser?.name || "Waiting for second person"}</h1>
            <p className="truncate text-xs text-[#aebac1]">
              {typingNames.length
                ? `${typingNames.join(", ")} typing...`
                : `${participants.length}/2 joined - Room ${user.roomId || roomId}`}
            </p>
          </div>
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10" aria-label="Copy room link" onClick={copyLink}>
            <Copy size={19} />
            {copied && <span className="absolute right-0 top-11 rounded bg-[#25d366] px-2 py-1 text-xs font-semibold text-[#0b141a]">Copied</span>}
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10" aria-label="Leave" onClick={leave}>
            <LogOut size={19} />
          </button>
        </header>

        <div className="flex items-center justify-between border-b border-[#2a3942] bg-[#111b21] px-4 py-3 text-xs text-[#aebac1]">
          <span className="flex min-w-0 items-center gap-2">
            <UsersRound size={15} />
            <span className="truncate">
              {participants.map((participant) => participant.name).join(" and ") || user.name}
            </span>
          </span>
          <span>{onlineUserIds.length} online</span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-[#0b141a] bg-[radial-gradient(circle_at_10%_20%,rgba(37,211,102,0.08),transparent_24%),radial-gradient(circle_at_90%_10%,rgba(0,168,132,0.08),transparent_22%)] px-3 py-4 scrollbar-thin sm:px-8">
          <div className="mx-auto flex max-w-3xl flex-col gap-2">
            {participants.length < 2 && (
              <div className="mx-auto mb-3 max-w-sm rounded-md bg-[#202c33] px-4 py-3 text-center text-sm text-[#d1d7db]">
                Share the room link and password. The chat starts when the second person joins.
              </div>
            )}

            {messages.map((message) => {
              const mine = message.senderId === user.id;
              return (
                <div key={message.id} className={`flex animate-slide-up ${mine ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[78%] rounded-md px-3 py-2 shadow ${mine ? "bg-[#005c4b]" : "bg-[#202c33]"}`}>
                    {!mine && <p className="mb-1 text-xs font-semibold text-[#25d366]">{message.senderName}</p>}
                    <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#aebac1]">
                      <span>{new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      {mine && <CheckCheck size={14} className="text-[#53bdeb]" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        </div>

        <form onSubmit={send} className="relative flex shrink-0 items-end gap-2 bg-[#202c33] px-3 py-3 sm:px-5">
          {showEmoji && (
            <div className="absolute bottom-16 left-3 z-20">
              <EmojiPicker
                width={320}
                height={390}
                onEmojiClick={(emoji) => setText((current) => `${current}${emoji.emoji}`)}
              />
            </div>
          )}
          <button type="button" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#aebac1] hover:bg-white/10" aria-label="Emoji" onClick={() => setShowEmoji(!showEmoji)}>
            <Smile size={22} />
          </button>
          <textarea
            className="max-h-32 min-h-11 flex-1 resize-none rounded-lg bg-[#2a3942] px-4 py-3 text-sm outline-none placeholder:text-[#8696a0]"
            placeholder="Message"
            rows={1}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
          />
          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-[#0b141a] transition hover:bg-[#20bd5a]" aria-label="Send">
            <Send size={20} />
          </button>
        </form>
      </section>
    </main>
  );
}
