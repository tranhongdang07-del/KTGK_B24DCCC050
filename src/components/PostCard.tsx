import React from "react";
import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const navigate = useNavigate();

  return (
    <div className="post-card">
      <img src={post.thumbnail} alt={post.title} className="thumb" />
      <h3>{post.title}</h3>
      <p className="meta">{post.author} • {post.date}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div className="actions">
        <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
        }}>Xóa</button>
      </div>
    </div>
  );
}
