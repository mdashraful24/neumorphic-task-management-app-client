import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { X, Plus, ClipboardList } from "lucide-react";

const getTodayString = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
};

const AddTaskModal = ({ onClose, onSubmit, isSubmitting }) => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm({
        mode: "onTouched",
        defaultValues: {
            title: "",
            category: "To-Do",
            dueDate: getTodayString(),
            description: "",
        },
    });

    const titleLength = (watch("title") || "").length;
    const descriptionLength = (watch("description") || "").length;

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape" && !isSubmitting) {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose, isSubmitting]);

    const getFieldClass = (hasError, extraClass = "") =>
        [
            "w-full rounded-xl bg-base-100 text-base-content placeholder:text-base-content/40 border",
            "transition-all duration-200 focus:outline-none focus:ring-4",
            hasError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-base-content/25 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-500/20",
            extraClass,
        ].join(" ");

    return createPortal(
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 sm:p-6 animate-modal-fade"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-task-modal-title"
        >
            <div className="relative w-full max-w-xl rounded-2xl bg-base-100 text-base-content shadow-2xl ring-1 ring-black/10 animate-modal-pop my-auto">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-base-content/10 px-6 py-5">
                    <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                            <ClipboardList size={24} />
                        </div>
                        <div>
                            <h2 id="add-task-modal-title" className="text-xl font-bold leading-tight">
                                Create New Task
                            </h2>
                            <p className="mt-0.5 text-sm text-base-content/60">
                                Add a new task to your board and stay organized.
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        aria-label="Close modal"
                        className="btn btn-ghost btn-sm btn-circle shrink-0"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-6 pt-5">
                    <div className="space-y-4">
                        {/* Title */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="add-task-title" className="text-sm font-semibold">
                                    Task Title <span className="text-red-500">*</span>
                                </label>
                                <span className="text-xs text-base-content/50">{titleLength}/50</span>
                            </div>
                            <input
                                id="add-task-title"
                                type="text"
                                autoFocus
                                placeholder="e.g., Design landing page mockup"
                                {...register("title", {
                                    required: "Title is required",
                                    validate: (value) =>
                                        value.trim().length > 0 || "Title cannot be only spaces",
                                    maxLength: {
                                        value: 50,
                                        message: "Title cannot exceed 50 characters",
                                    },
                                })}
                                className={getFieldClass(Boolean(errors.title), "px-3.5 py-2.5 text-sm")}
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs font-medium text-red-500">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        {/* Category & Due Date */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="add-task-category" className="block text-sm font-semibold mb-1.5">
                                    Category <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="add-task-category"
                                    {...register("category", {
                                        required: "Category is required",
                                    })}
                                    className={getFieldClass(Boolean(errors.category), "px-3 py-2.5 text-sm cursor-pointer")}
                                >
                                    <option value="To-Do">To-Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Done">Done</option>
                                </select>
                                {errors.category && (
                                    <p className="mt-1 text-xs font-medium text-red-500">
                                        {errors.category.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="add-task-due-date" className="block text-sm font-semibold mb-1.5">
                                    Due Date <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="add-task-due-date"
                                    type="date"
                                    {...register("dueDate", {
                                        required: "Due date is required",
                                    })}
                                    className={getFieldClass(Boolean(errors.dueDate), "px-3.5 py-2.5 text-sm cursor-pointer")}
                                />
                                {errors.dueDate && (
                                    <p className="mt-1 text-xs font-medium text-red-500">
                                        {errors.dueDate.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="add-task-description" className="text-sm font-semibold">
                                    Description{" "}
                                    <span className="font-normal text-base-content/50">(optional)</span>
                                </label>
                                <span className="text-xs text-base-content/50">{descriptionLength}/200</span>
                            </div>
                            <textarea
                                id="add-task-description"
                                rows={4}
                                placeholder="Add more details about this task..."
                                {...register("description", {
                                    maxLength: {
                                        value: 200,
                                        message: "Description cannot exceed 200 characters",
                                    },
                                })}
                                className={getFieldClass(Boolean(errors.description), "px-3.5 py-2.5 text-sm resize-none")}
                            />
                            {errors.description && (
                                <p className="mt-1 text-xs font-medium text-red-500">
                                    {errors.description.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Footer buttons */}
                    <div className="mt-6 -mx-6 -mb-0 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 rounded-b-2xl border-t border-base-content/10 bg-base-200/60 px-6 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="px-4 py-2 text-white bg-red-700 rounded-lg"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center gap-1 px-4 py-2 text-white bg-blue-700 rounded-lg"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Plus size={18} />
                                    Create Task
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default AddTaskModal;
