import React from "react";
import Header from "./components/Header";
import ProfileHeader from "./components/ProfileHeader";
import Tabs from "./components/Tabs";
import Intro from "./components/Intro";
import Friends from "./components/Friends";
import Photos from "./components/Photos";
import Post from "./components/Post";
import BottomNav from "./components/BottomNav";
import "./styles/global.css";

export default function App() {
  const user = {
    name: "Angell Red Lequin",
    handle: "",
    friends: "2.9k",
    bio: "Corpuz Hero & Mericano Norpha",
    avatar: "/avatar1.jpg",
    cover: "/cover.jpg",
    location: "Pagadian City",
    work: "Student / Content Creator",
    school: "West Prime Horizon Institute Inc.",
    hometown: "Pagadian City",
  };

  const posts = [
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "2 hours ago",
      content: "illegal expensive",
      image: "/post1.jpg",
      likes: 199,
      comments: 46,
      shares: 21,
    },
    {
      author: "Hailey Corpuz",
      avatar: "/avatar2.jpg",
      time: "10 hours ago",
      content: "eyy!",
      image: "/post2.jpg",
      likes: 90,
      comments: 20,
      shares: 19,
    },
    {
      author: "Norpha Mericano",
      avatar: "/avatar3.jpg",
      time: "5 hours ago",
      content: ";)",
      image: "/post3.jpg",
      likes: 81,
      comments: 70,
      shares: 25,
    },
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "bestie",
      image: "/post4.jpg",
      likes: 95,
      comments: 30,
      shares: 30,
    },
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "2 hours ago",
      content: "panda",
      image: "/post5.jpg",
      likes: 125,
      comments: 46,
      shares: 21,
    },
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "10 hours ago",
      content: "trio",
      image: "/post6.jpg",
      likes: 65,
      comments: 30,
      shares: 20,
    },
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "trio",
      image: "/post7.jpg",
      likes: 78,
      comments: 80,
      shares: 25,
    },
    {
      author: "Angell Red Lequin",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "beshie",
      image: "/post4.jpg",
      likes: 45,
      comments: 23,
      shares: 10,
    },
  ];

  const friends = [
    { name: "Norpha Mericano", avatar: "/friend1.jpg" },
    { name: "Lovey mhyle Edulan", avatar: "/friend2.jpg" },
    { name: "Delta Coy", avatar: "/friend7.jpg" },
    { name: "Aniemae Fiel", avatar: "/friend8.jpg" },
    { name: "Aliza Leviste", avatar: "/friend6.jpg" },
  ];

  const photos = [
    "/photo1.jpg",
    "/photo2.jpg",
    "/post3.jpg",
    "/post2.jpg",
    "/post1.jpg",
    "/post4.jpg",
  ];

  return (
    <div className="app-root">
      <Header />
      <ProfileHeader user={user} />
      <Tabs />
      <Intro user={user} />
      <Friends friends={friends} />
      <Photos photos={photos} />

      {/* Show create post box only above the first post */}
      {posts.map((p, i) => (
        <Post key={i} post={p} showCreateBox={i === 0} />
      ))}

      <BottomNav />
    </div>
  );
}
