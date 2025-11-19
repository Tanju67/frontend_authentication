import { useState } from "react";
import { FaCamera, FaUser } from "react-icons/fa";
import { IoMailSharp } from "react-icons/io5";
import { useAuthStore } from "../../shared/store/useAuthStore";
import { formatDate } from "../../shared/utils/helper";
import { ToastContainer } from "react-toastify";
import imageUpload from "../../shared/utils/imageUpload";
import avatar from "../../assets/avatar.png";

function Profile() {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    imageUpload(e, async (base64Image) => {
      setSelectedImg(base64Image);
      await updateProfile({ image: base64Image });
    });
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="mx-auto max-w-2xl p-4 py-8">
        <div className="bg-base-300 space-y-8 rounded-xl p-6">
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar upload section */}

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={selectedImg || authUser.image || avatar}
                alt="Profile"
                className="size-32 rounded-full border-4 object-cover"
              />
              <label
                htmlFor="avatar-upload"
                className={`bg-base-content absolute right-0 bottom-0 cursor-pointer rounded-full p-2 transition-all duration-200 hover:scale-105 ${
                  isUpdatingProfile ? "pointer-events-none animate-pulse" : ""
                } `}
              >
                <FaCamera className="text-base-200 h-5 w-5" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {isUpdatingProfile
                ? "Uploading..."
                : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <FaUser className="h-4 w-4" />
                Full Name
              </div>
              <p className="bg-base-200 rounded-lg border px-4 py-2.5 capitalize">
                {authUser?.fullName}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <IoMailSharp className="h-4 w-4" />
                Email Address
              </div>
              <p className="bg-base-200 rounded-lg border px-4 py-2.5">
                {authUser?.email}
              </p>
            </div>
          </div>

          <div className="bg-base-300 mt-6 rounded-xl p-6">
            <h2 className="mb-4 text-lg font-medium">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-zinc-700 py-2">
                <span>Member Since</span>
                <span>{formatDate(authUser?.createdAt)}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Account Status</span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
          </div>
        </div>
        <ToastContainer />
      </div>
    </div>
  );
}

export default Profile;
