import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { History } from "lucide-react";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const ActivityLog = ({ logs, email }) => {
    const axiosPublic = useAxiosPublic();
    const queryClient = useQueryClient();
    const lastPostedLogRef = useRef(null);

    useEffect(() => {
        if (logs.length > 0 && email) {
            const lastLog = logs[logs.length - 1];

            if (lastPostedLogRef.current === lastLog) {
                return;
            }
            lastPostedLogRef.current = lastLog;

            axiosPublic
                .post("/activity-logs", {
                    message: lastLog.message,
                    timestamp: lastLog.timestamp,
                    email,
                })
                .then(() => {
                    queryClient.invalidateQueries({ queryKey: ["activityLogs", email] });
                })
                .catch((error) => {
                    console.error("Error saving log:", error);
                });
        }
    }, [logs, email, axiosPublic, queryClient]);

    return (
        <div className="mt-12 flex justify-center">
            <Link
                to="/activity-logs"
                className="btn btn-outline border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 gap-2 px-6"
            >
                <History size={18} />
                Show Activity Logs
            </Link>
        </div>
    );
};

export default ActivityLog;
