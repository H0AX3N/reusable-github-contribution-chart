import { useEffect } from "react";
import CalHeatmap from "cal-heatmap";
import 'cal-heatmap/cal-heatmap.css';
import PropTypes from 'prop-types';
import { useContributions } from "../hooks/useContributions";

const GithubChart = ({ username, token }) => {
    const { data, loading } = useContributions(username, token);

    useEffect(() => {
        let calendar;
        if (!loading && data.length > 0) {
            const maxValue = Math.max(...data.map(d => d.value));

            // Calculate the start date (1 year ago from today)
            const today = new Date();
            const oneYearAgo = new Date();
            oneYearAgo.setFullYear(today.getFullYear() - 1);
            oneYearAgo.setDate(today.getDate() + 1); // Start from one day after a year ago to include today

            calendar = new CalHeatmap();
            calendar.paint({
                itemSelector: "#github-calendar",
                data: {
                    source: data,
                    type: "json",
                    x: "date",
                    y: "value",
                },
                date: { 
                    start: oneYearAgo,
                    // Alternatively, you can be more explicit:
                    // start: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
                },
                range: 12, // Show 12 months (going forward from the start date)
                scale: {
                    color: {
                        type: "threshold",
                        range: ["#9e9b9b3e", "#5f5f5fff", "#9a9a9aff", "#dcdcdcff"],
                        domain: [1, Math.ceil(maxValue * 0.25), Math.ceil(maxValue * 0.5), Math.ceil(maxValue * 0.75)],
                    },
                },
                domain: {
                    type: "month", // Changed to month for better year view
                    gutter: 4,
                },
                subDomain: {
                    type: "day",
                    radius: 2,
                    width: 12,
                    height: 12,
                    gutter: 3,
                },
                tooltip: {
                    text: function (date, value, dayjsDate) {
                        return `${value || 0} contributions on ${dayjsDate.format('MMM DD, YYYY')}`;
                    }
                }
            });
        }

        return () => {
            if (calendar) {
                calendar.destroy();
            }
        };
    }, [loading, data]);

    if (loading) return <p>Loading contributions...</p>;

    return (
        <div>
            <h3>@{username}'s GitHub Contributions</h3>
            <div id="github-calendar"></div>
        </div>
    );
};

GithubChart.propTypes = {
    username: PropTypes.string.isRequired,
    token: PropTypes.string.isRequired
};

export default GithubChart;