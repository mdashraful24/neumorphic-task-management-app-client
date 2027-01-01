import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { format, formatDistanceToNow } from "date-fns";
import {
    Activity,
    AlertCircle,
    ArrowLeft,
    ArrowLeftRight,
    Clock,
    Pencil,
    PlusCircle,
    RefreshCw,
    Search,
    Trash2,
    X,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const LOG_TYPES = {
    created: {
        label: "Created",
        icon: PlusCircle,
        boxClass: "bg-green-500/10 text-green-500",
        badgeClass: "bg-green-500/10 text-green-500",
    },
    updated: {
        label: "Updated",
        icon: Pencil,
        boxClass: "bg-amber-500/10 text-amber-500",
        badgeClass: "bg-amber-500/10 text-amber-500",
    },
    moved: {
        label: "Moved",
        icon: ArrowLeftRight,
        boxClass: "bg-blue-500/10 text-blue-500",
        badgeClass: "bg-blue-500/10 text-blue-500",
    },
    deleted: {
        label: "Deleted",
        icon: Trash2,
        boxClass: "bg-red-500/10 text-red-500",
        badgeClass: "bg-red-500/10 text-red-500",
    },
    other: {
        label: "Activity",
        icon: Activity,
        boxClass: "bg-base-300 text-base-content/70",
        badgeClass: "bg-base-300 text-base-content/70",
    },
};

const getLogTypeKey = (message = "") => {
    const lower = message.toLowerCase();
    if (lower.includes("created")) return "created";
    if (lower.includes("updated")) return "updated";
    if (lower.includes("moved")) return "moved";
    if (lower.includes("deleted")) return "deleted";
    return "other";
};

const parseLogDate = (log) => {
    const raw = log.timestamp || log.createdAt;
    if (!raw) return null;
    const date = raw instanceof Date ? raw : new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date;
};

const FILTER_TABS = [
    { key: "all", label: "All" },
    { key: "created", label: "Created" },
    { key: "updated", label: "Updated" },
    { key: "moved", label: "Moved" },
    { key: "deleted", label: "Deleted" },
];

const ActivityLogs = () => {
    const { user } = useAuth();
    const axiosPublic = useAxiosPublic();
    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { data: logs = [], isLoading, isError, error, refetch, isFetching } = useQuery({
        queryKey: ["activityLogs", user?.email],
        queryFn: async () => {
            const response = await axiosPublic.get(`/activity-logs/${encodeURIComponent(user.email)}`);
            return Array.isArray(response.data) ? response.data : [];
        },
        enabled: Boolean(user?.email),
    });

    const sortedLogs = useMemo(() => {
        return [...logs].sort((a, b) => {
            const dateA = parseLogDate(a)?.getTime() ?? 0;
            const dateB = parseLogDate(b)?.getTime() ?? 0;
            if (dateB !== dateA) return dateB - dateA;
            return String(b._id || "").localeCompare(String(a._id || ""));
        });
    }, [logs]);

    const typeCounts = useMemo(() => {
        const counts = { all: logs.length, created: 0, updated: 0, moved: 0, deleted: 0 };
        for (const log of logs) {
            const key = getLogTypeKey(log.message);
            if (key in counts && key !== "all") counts[key] += 1;
        }
        return counts;
    }, [logs]);

    const filteredLogs = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return sortedLogs.filter((log) => {
            const matchesType = typeFilter === "all" || getLogTypeKey(log.message) === typeFilter;
            const matchesSearch = !query || (log.message || "").toLowerCase().includes(query);
            return matchesType && matchesSearch;
        });
    }, [sortedLogs, typeFilter, searchQuery]);

    const hasActiveFilters = searchQuery.trim() !== "" || typeFilter !== "all";

    const clearFilters = () => {
        setSearchQuery("");
        setTypeFilter("all");
    };

    return (
        <div className="container mx-auto min-h-screen max-w-5xl px-4 py-8 md:py-10">
            <Helmet>
                <title>Activity Logs | ProTasker</title>
            </Helmet>

            {/* Top actions */}
            <div className="flex items-center justify-between gap-3 mb-6">
                <Link to="/" className="btn btn-ghost btn-sm gap-2 px-3">
                    <ArrowLeft size={18} />
                    Back to Board
                </Link>
                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="btn btn-sm btn-outline gap-2"
                >
                    <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
                    {isFetching ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                        <Activity size={30} />
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">Activity Logs</h1>
                        <p className="text-sm md:text-base text-base-content/60 mt-1">
                            View every task action recorded on your account.
                        </p>
                    </div>
                </div>
                <span className="self-start sm:self-auto badge badge-lg bg-blue-600 text-white border-none font-semibold px-4 py-3">
                    {logs.length} {logs.length === 1 ? "log" : "logs"}
                </span>
            </div>

            {/* Filters & Search */}
            <div className="bg-base-200/60 rounded-2xl border border-base-content/10 shadow-sm p-4 sm:p-5 mb-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {FILTER_TABS.map((tab) => {
                            const isActive = typeFilter === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setTypeFilter(tab.key)}
                                    className={`btn btn-sm rounded-full border-none gap-1.5 ${
                                        isActive
                                            ? "bg-blue-600 text-white hover:bg-blue-700"
                                            : "bg-base-100 text-base-content hover:bg-base-300"
                                    }`}
                                >
                                    {tab.label}
                                    <span
                                        className={`text-xs rounded-full px-1.5 py-0.5 ${
                                            isActive
                                                ? "bg-white/20 text-white"
                                                : "bg-base-300 text-base-content/70"
                                        }`}
                                    >
                                        {typeCounts[tab.key] ?? 0}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full lg:w-72">
                        <Search
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none"
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search logs..."
                            className="w-full rounded-xl border border-base-content/20 bg-base-100 pl-10 pr-9 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            {isLoading ? (
                <div className="bg-base-200/60 rounded-2xl border border-base-content/10 py-20 flex flex-col items-center justify-center gap-4">
                    <span className="loading loading-spinner loading-lg text-blue-600"></span>
                    <p className="text-sm text-base-content/60">Loading your activity logs...</p>
                </div>
            ) : isError ? (
                <div className="bg-base-200/60 rounded-2xl border border-red-500/30 py-14 px-6 flex flex-col items-center text-center gap-3">
                    <AlertCircle size={40} className="text-red-500" />
                    <h2 className="text-lg font-bold">Failed to load activity logs</h2>
                    <p className="text-sm text-base-content/60 max-w-md">
                        {error?.message || "Something went wrong while fetching your logs. Please try again."}
                    </p>
                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white border-none mt-2"
                    >
                        Try Again
                    </button>
                </div>
            ) : sortedLogs.length === 0 ? (
                <div className="bg-base-200/60 rounded-2xl border border-base-content/10 py-16 px-6 flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-base-300 mb-4">
                        <Activity size={30} className="text-base-content/50" />
                    </div>
                    <h2 className="text-lg font-bold mb-1">No activity recorded yet</h2>
                    <p className="text-sm text-base-content/60 max-w-sm mb-6">
                        Create, edit, move, or delete a task on your board and your activity will show up here.
                    </p>
                    <Link to="/" className="btn bg-blue-600 hover:bg-blue-700 text-white border-none btn-sm px-5">
                        Go to Task Board
                    </Link>
                </div>
            ) : filteredLogs.length === 0 ? (
                <div className="bg-base-200/60 rounded-2xl border border-base-content/10 py-14 px-6 flex flex-col items-center text-center gap-3">
                    <Search size={36} className="text-base-content/40" />
                    <h2 className="text-lg font-bold">No matching logs</h2>
                    <p className="text-sm text-base-content/60">
                        No logs match your current search or filter.
                    </p>
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="btn btn-sm btn-outline mt-2"
                    >
                        Clear Filters
                    </button>
                </div>
            ) : (
                <div className="bg-base-200/60 rounded-2xl border border-base-content/10 shadow-sm p-4 sm:p-6">
                    {hasActiveFilters && (
                        <p className="text-xs text-base-content/60 mb-4">
                            Showing {filteredLogs.length} of {logs.length} logs
                        </p>
                    )}
                    <ul className="space-y-3">
                        {filteredLogs.map((log, index) => {
                            const type = LOG_TYPES[getLogTypeKey(log.message)];
                            const Icon = type.icon;
                            const date = parseLogDate(log);

                            return (
                                <li
                                    key={log._id || index}
                                    className="flex items-start gap-4 rounded-xl bg-base-100 border border-base-content/10 p-4 shadow-sm transition-all hover:shadow-md hover:border-blue-500/30"
                                >
                                    <div
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${type.boxClass}`}
                                    >
                                        <Icon size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm sm:text-base break-words leading-snug">
                                            {log.message}
                                        </p>
                                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-base-content/60">
                                            <span
                                                className={`font-semibold px-2 py-0.5 rounded-full ${type.badgeClass}`}
                                            >
                                                {type.label}
                                            </span>
                                            {date ? (
                                                <span className="inline-flex items-center gap-1.5 flex-wrap">
                                                    <Clock size={13} />
                                                    <span>{format(date, "MMM d, yyyy, h:mm a")}</span>
                                                    <span className="text-base-content/40">·</span>
                                                    <span>{formatDistanceToNow(date, { addSuffix: true })}</span>
                                                </span>
                                            ) : (
                                                log.timestamp && <span>{log.timestamp}</span>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ActivityLogs;
