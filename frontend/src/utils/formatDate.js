export const formatDate = (
  value,
  options = {
    month: "short",
    day: "numeric",
    year: "numeric",
  }
) => {
  if (!value) {
    return "N/A";
  }

  return new Intl.DateTimeFormat(
    "en-US",
    options
  ).format(new Date(value));
};

export const formatRelativeTime = (value) => {
  if (!value) {
    return "Just now";
  }

  const target = new Date(value).getTime();
  const now = Date.now();
  const diffInMinutes = Math.round(
    (target - now) / 60000
  );
  const formatter = new Intl.RelativeTimeFormat(
    "en",
    {
      numeric: "auto",
    }
  );

  const ranges = [
    {
      limit: 60,
      divider: 1,
      unit: "minute",
    },
    {
      limit: 1440,
      divider: 60,
      unit: "hour",
    },
    {
      limit: 10080,
      divider: 1440,
      unit: "day",
    },
    {
      limit: 43800,
      divider: 10080,
      unit: "week",
    },
  ];

  const range =
    ranges.find(
      (item) =>
        Math.abs(diffInMinutes) < item.limit
    ) || {
      divider: 43800,
      unit: "month",
    };

  return formatter.format(
    Math.round(diffInMinutes / range.divider),
    range.unit
  );
};
