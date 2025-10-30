import React, { useState } from "react";
import { Post } from "../types/Post";
import PostCard from "./PostCard";
import { useNavigate } from "react-router-dom";
import "./PostList.css";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostList({ posts, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="top-bar">
        <h2>Danh sách bài viết ({filtered.length})</h2>
        <button onClick={() => navigate("/create")}>Viết bài mới</button>
      </div>

      <input
        type="text"
        placeholder="Tìm theo tiêu đề..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="grid">
        {filtered.map(p => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
