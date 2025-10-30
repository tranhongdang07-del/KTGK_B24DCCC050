import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts?: Post[];
  onSubmit: (post: Post) => void;
}

export default function PostForm({ posts, onSubmit }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const current = posts?.find(p => p.id === Number(id));

  const [form, setForm] = useState<Post>(
    current || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: new Date().toISOString().split("T")[0],
    }
  );

  useEffect(() => {
    if (current) setForm(current);
  }, [current]);

  const validate = () => {
    if (form.title.length < 10) return alert("Tiêu đề ≥ 10 ký tự");
    if (form.author.length < 3) return alert("Tác giả ≥ 3 ký tự");
    if (form.content.length < 50) return alert("Nội dung ≥ 50 ký tự");
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(form);
    alert(editing ? "Cập nhật thành công!" : "Đăng bài thành công!");
    navigate(editing ? `/posts/${form.id}` : "/");
  };

  return (
    <div className="form-container">
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <input placeholder="Tiêu đề" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
      <input placeholder="Tác giả" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
      <input placeholder="URL ảnh thumbnail" value={form.thumbnail} onChange={e => setForm({...form, thumbnail: e.target.value})} />
      <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
        <option>Công nghệ</option><option>Du lịch</option><option>Ẩm thực</option><option>Đời sống</option><option>Khác</option>
      </select>
      <textarea placeholder="Nội dung bài viết..." value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={10} />
      <div className="actions">
        <button onClick={handleSubmit}>{editing ? "Cập nhật" : "Đăng bài"}</button>
        <button onClick={() => navigate(editing ? `/posts/${form.id}` : "/")}>Hủy</button>
      </div>
    </div>
  );
}
