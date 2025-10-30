import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostDetail({ posts, onDelete }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết.</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      navigate("/");
    }
  };

  return (
    <div>
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", borderRadius: 8 }} />
      <h1>{post.title}</h1>
      <p>{post.author} • {post.date}</p>
      <p>{post.content}</p>
      <div className="actions">
        <button onClick={() => navigate("/")}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button onClick={handleDelete}>Xóa bài viết</button>
      </div>
    </div>
  );
}
