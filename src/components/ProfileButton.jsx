import { useState } from "react";
import ProfileModal from "./ProfileModal";

function ProfileButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="profile-trigger"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        <span className="profile-trigger-dot" />
        <span>PROFILE</span>
        <span className="profile-trigger-arrow">↗</span>
      </button>

      {isOpen && (
        <ProfileModal
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export default ProfileButton;