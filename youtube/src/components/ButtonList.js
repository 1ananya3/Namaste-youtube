import Button from "./Button";

const ButtonList = () => {
    const list = ["All", "Music", "Live", "Cricket", "Game", "Mixes", "Cooking", "News", "Playlist", "Podcasts", "Mantras", "Highlight", "Flims", "Comedy",
        "Meditation", "Exercise", "Recently Uploaded", "Watched", "New to you"]
    return (
        <div className="flex overflow-x-auto no-scrollbar">
            {list.map((name) => <Button key={name} name={name} />)}
        </div>
    )
}
export default ButtonList;