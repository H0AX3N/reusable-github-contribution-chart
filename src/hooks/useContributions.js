import { useEffect, useState } from "react";
import { fetchContributions } from "../api/githubApi";

// In useContributions hook
export function useContributions(username, token) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchContributions(username, token)
            .then((contribs) => {
                setData(contribs);
                setLoading(false);
            })
            .catch((err) => {
                setError(err);
                setLoading(false);
                console.error('Error fetching contributions:', err);
            });
    }, [username, token]);

    return { data, loading, error };
}
