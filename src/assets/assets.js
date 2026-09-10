import logo from "./vibe-logo.svg";
import sample_cover from "./sample_cover.jpg";
import bgImage from "./bgImage.png";
import { Home, MessageCircle, Search, UserIcon, Users } from "lucide-react";
import sponsored_img from "./sponsored_img.png";

export const assets = {
  logo,
  sample_cover,
  bgImage,
  sponsored_img,
};

export const menuItemsData = [
  { to: "/", label: "Trang chủ", Icon: Home },
  { to: "/messages", label: "Tin nhắn", Icon: MessageCircle },
  { to: "/connections", label: "Bạn bè", Icon: Users },
  { to: "/discover", label: "Khám phá", Icon: Search },
  { to: "/profile", label: "Hồ sơ", Icon: UserIcon },
];
