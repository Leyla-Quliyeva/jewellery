import { Mail, Trash2, Check } from "lucide-react";
import { toast } from "sonner";
import {
  useGetMessagesQuery,
  useMarkMessageReadMutation,
  useDeleteMessageMutation,
} from "@/services/contactApi";
import { QuarterRing } from "@/components/quarter-ring";

const Messages = () => {
  const { data: messages = [], isLoading, isError } = useGetMessagesQuery();
  const [markRead] = useMarkMessageReadMutation();
  const [deleteMessage] = useDeleteMessageMutation();

  const handleRead = async (id: string) => {
    try {
      await markRead(id).unwrap();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this message?"))
      return;
    try {
      await deleteMessage(id).unwrap();
      toast.success("Message deleted");
    } catch {
      toast.error("Could not delete the message");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  }
  if (isError)
    return <p className="p-6 text-red-500">Failed to load messages</p>;

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="p-6 ">
      <h1 className="mb-1 text-2xl font-semibold">Messages</h1>
      <p className="mb-6 text-sm text-gray-500">
        Total {messages.length}, unread {unread}
      </p>

      {messages.length === 0 && (
        <p className="text-gray-500">No messages yet</p>
      )}

      <div className="space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-lg border p-4 ${
              m.read ? "bg-white" : "border-orange-300 bg-orange-50"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium">{m.name}</p>
                <a
                  href={`mailto:${m.email}`}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:underline"
                >
                  <Mail size={14} /> {m.email}
                </a>
              </div>
              <span className="text-xs text-gray-500">
                {new Date(m.createdAt).toLocaleString("en-GB")}
              </span>
            </div>

            <p className="mt-3 whitespace-pre-wrap wrap-break-word text-sm">
              {m.message}
            </p>

            <div className="mt-4 flex gap-2">
              {!m.read && (
                <button
                  onClick={() => handleRead(m.id)}
                  className="flex cursor-pointer items-center gap-1 transition-colors duration-300 ease-in-out rounded border px-3 py-1 text-sm  text-orange-600 border-orange-400 hover:bg-orange-400 hover:text-white"
                >
                  <Check size={14} /> Mark as read
                </button>
              )}
              <button
                onClick={() => handleDelete(m.id)}
                className="flex cursor-pointer items-center gap-1 rounded border transition-colors duration-300 ease-in-out border-orange-400 px-3 py-1 text-sm text-orange-600 hover:bg-orange-400 hover:text-white"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
