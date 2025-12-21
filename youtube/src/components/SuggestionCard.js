import { useEffect } from "react"


const SuggestionCard = ({ info }) => {
  console.log(info)
  if (!info) return
  const { snippet, statistics } = info
  const { channelTitle, title, thumbnails, publishedAt } = snippet
  const timeAgo = (dateString) => {
    const now = new Date();
    const past = new Date(dateString);
    const seconds = Math.floor((now - past) / 1000);

    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };

    for (let unit in intervals) {
      const value = Math.floor(seconds / intervals[unit]);
      if (value >= 1) {
        return `${value} ${unit}${value > 1 ? "s" : ""} ago`;
      }
    }

    return "just now";
  };

  return (
    <div className="flex flex-row my-4">
      <img className="rounded-lg" alt="thumbnail" src={thumbnails?.default?.url} />
      <div className="flex flex-col px-2">
        <span className="font-bold text-md px-1">{title}</span>
        <span className="text-xs text-gray-700 px-1">{channelTitle}</span>
        <div className="flex flex-row">
          <span className="text-xs text-gray-700 px-1">{statistics.viewCount} views</span>
          <span className="text-xs text-gray-700 px-1">{timeAgo(publishedAt)}</span>
        </div>
      </div>
      <ul>

      </ul>

    </div>
  )
}
export default SuggestionCard