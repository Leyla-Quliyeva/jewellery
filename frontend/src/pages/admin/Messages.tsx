import { useState } from "react";
import { Mail, Trash2, Check } from "lucide-react";
import { toast } from "sonner";
import {
  useGetMessagesQuery,
  useMarkMessageReadMutation,
  useDeleteMessageMutation,
} from "@/services/contactApi";
import { QuarterRing } from "@/components/quarter-ring";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const Messages = () => {
  const { data: messages = [], isLoading, isError } = useGetMessagesQuery();
  const [markRead] = useMarkMessageReadMutation();
  const [deleteMessage, { isLoading: isDeleting }] = useDeleteMessageMutation();
  const [messageToDelete, setMessageToDelete] = useState<string | null>(null);

  const handleRead = async (id: string) => {
    try {
      await markRead(id).unwrap();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async () => {
    if (!messageToDelete) return;
    try {
      await deleteMessage(messageToDelete).unwrap();
      toast.success("Message deleted");
    } catch {
      toast.error("Could not delete the message");
    } finally {
      setMessageToDelete(null);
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
    <div className="p-6">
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
                  className="flex cursor-pointer items-center gap-1 rounded border border-orange-400 px-3 py-1 text-sm text-orange-600 transition-colors duration-300 ease-in-out hover:bg-orange-400 hover:text-white"
                >
                  <Check size={14} /> Mark as read
                </button>
              )}
              <button
                onClick={() => setMessageToDelete(m.id)}
                disabled={isDeleting}
                className="flex cursor-pointer items-center gap-1 rounded border border-orange-400 px-3 py-1 text-sm text-orange-600 transition-colors duration-300 ease-in-out hover:bg-orange-400 hover:text-white disabled:opacity-60"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <AlertDialog
        open={messageToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setMessageToDelete(null);
        }}
      >
        <AlertDialogContent className="urbanist">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete message?</AlertDialogTitle>
            <AlertDialogDescription>
              This message will be permanently deleted. This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="cursor-pointer bg-orange-500 text-white hover:bg-orange-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Messages;
