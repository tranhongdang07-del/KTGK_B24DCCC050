import { Post } from "../types/Post";

export const initialPosts: Post[] = [
  {
    id: 1,
    title: "Khám phá React Router DOM",
    author: "Nguyễn Văn A",
    thumbnail: "https://picsum.photos/300/200?1",
    content: "React Router giúp tạo các ứng dụng React nhiều trang một cách đơn giản và mạnh mẽ...",
    category: "Công nghệ",
    date: "2025-10-10"
  },
  {
    id: 2,
    title: "Hành trình du lịch Sapa",
    author: "Trần Thị B",
    thumbnail: "https://picsum.photos/300/200?2",
    content: "Sapa là địa điểm lý tưởng cho những ai yêu thích thiên nhiên và khí hậu mát mẻ...",
    category: "Du lịch",
    date: "2025-09-25"
  },
  {
    id: 3,
    title: "Ẩm thực đường phố Hà Nội",
    author: "Lê Văn C",
    thumbnail: "https://picsum.photos/300/200?3",
    content: "Ẩm thực Hà Nội luôn hấp dẫn với những món ăn dân dã mà đậm đà bản sắc...",
    category: "Ẩm thực",
    date: "2025-10-05"
  }
];
