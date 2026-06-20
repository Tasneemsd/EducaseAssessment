import "../styles/Profile.css";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <p className="no-user">No user data found</p>;
  }

  return (
    <div className="page-wrapper">
      <div className="mobile-container">

        <div className="header">
          <h2 className="title">Account Settings</h2>
        </div>

      
        <div className="profile-card">

    
          <div className="profile-info">

            <div className="avatar-wrapper">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="avatar-img"
              />

              <span className="camera-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2" strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
              </span>
            </div>

            <div className="details">
              <h4>{user.name}</h4>
              <p className="email">{user.email}</p>
            </div>

          </div>

          <p className="bio">{user.bio}</p>

          <div className="divider-wrapper">
            <hr />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;