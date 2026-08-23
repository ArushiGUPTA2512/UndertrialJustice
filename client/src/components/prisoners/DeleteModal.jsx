import { FiAlertTriangle, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "motion/react";

const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  loading = false,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !loading
            ) {
              onClose();
            }
          }}
        >

          <motion.div
            initial={{
              opacity: 0,
              y: 8,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 6,
              scale: 0.98,
            }}
            transition={{
              duration: 0.18,
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-xl border border-[#343a40] bg-[#191c1f] shadow-2xl"
          >

            {/* Header */}

            <div className="flex items-start justify-between border-b border-[#2a2e33] px-5 py-4">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#5a3030] bg-[#291b1b] text-[#df7a7a]">
                  <FiAlertTriangle size={17} />
                </div>

                <div>

                  <h2
                    id="delete-title"
                    className="font-['Inter'] text-sm font-semibold text-[#e7e3da]"
                  >
                    Delete prisoner record
                  </h2>

                  <p className="mt-0.5 text-xs text-[#68717b]">
                    This action requires confirmation.
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="rounded-lg p-2 text-[#68717b] transition-colors hover:bg-[#24282d] hover:text-[#ddd8cf] disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close dialog"
              >
                <FiX size={17} />
              </button>

            </div>

            {/* Content */}

            <div className="px-5 py-6">

              <p className="text-sm leading-6 text-[#aeb5bd]">
                Are you sure you want to delete this
                prisoner record?
              </p>

              <div className="mt-4 rounded-lg border border-[#2a2e33] bg-[#15181b] px-4 py-3">

                <p className="text-xs leading-5 text-[#7f8790]">
                  The record will be removed from the
                  current system. Make sure the record is
                  no longer required before continuing.
                </p>

              </div>

            </div>

            {/* Actions */}

            <div className="flex items-center justify-end gap-2 border-t border-[#2a2e33] px-5 py-4">

              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="btn-secondary px-4 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="rounded-lg border border-[#713737] bg-[#3a2020] px-4 py-2.5 text-sm font-medium text-[#e28a8a] transition-colors hover:bg-[#472424] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Deleting..."
                  : "Delete record"}
              </button>

            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
};

export default DeleteModal;