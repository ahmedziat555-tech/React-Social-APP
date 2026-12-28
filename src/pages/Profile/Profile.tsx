import CreatePost from "../../components/CreatePost/CreatePost";
import ProfileInfo from "../../components/ProfileInfo/ProfileInfo";
import UserPosts from "../../components/UserPosts/UserPosts";

export default function Profile() {
  return (
    <>
      <title>Profile page</title>
      {/* Profile Info */}
      <ProfileInfo />
      {/* Create Post */}
      <section className="w-1/2 mx-auto">
        <CreatePost />
      </section>

      {/* User Posts */}
      <section className="w-1/2 mx-auto">
        <UserPosts />
      </section>
    </>
  );
}
