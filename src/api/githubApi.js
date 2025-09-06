export async function fetchContributions(username, token) {
    const query = `
    query {
        user(login: "${username}") {
            contributionsCollection {
                contributionCalendar {
                    weeks {
                        contributionDays {
                            date
                            contributionCount
                        }
                    }
                }
            }
        }
    }`;

    const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `bearer ${token}`,
        },
        body: JSON.stringify({ query }),
    });

    const result = await response.json();

    return result.data.user.contributionsCollection.contributionCalendar.weeks
        .flatMap((week) =>
            week.contributionDays.map((d) => ({
                date: d.date,
                value: d.contributionCount,
            }))
        );
}
