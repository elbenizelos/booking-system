export default function ConfirmModal({
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: any) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-md border border-white/10 shadow-xl">
        <h2 className="text-2xl font-semibold mb-3">{title}</h2>
        <p className="text-gray-300 mb-6">{message}</p>

        <div className="flex gap-4">
          <button
            className="flex-1 py-3 rounded-xl bg-gray-700 hover:bg-gray-800"
            onClick={onCancel}
          >
            {cancelText}
          </button>

          <button
            className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
