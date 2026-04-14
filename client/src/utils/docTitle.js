const titleMap = {
  "/": "News Feed",
  "/home": "News Feed",
  "/signin": "Sign In",
  "/signup": "Sign Up",
  "/profile": "User Profile",
  "/saved": "Saved Posts",
  "/edit-profile": "Edit Profile",
  "/communities": "Communities",
  "/my-communities": "My Communities",
  "/following": "Following",
  "/devices-locations": "Devices & Locations",
  "/verify-email": "Verify Email",
  "/email-verified": "Email Verified",
  "/block-device": "Block Device",
  "/login-verified": "Login Verified",
};

export const getTitleFromRoute = (path) => {
  if (titleMap[path]) {
    return `${titleMap[path]} | Senior Junior Connect`;
  }

  const userProfileRegex = /^\/user\/(\w+)$/;
  const postRegex = /^\/(my\/)?post\/(\w+)$/;
  const communityRegex =
    /^\/community\/(\w+)(\/report|\/reported-post|\/moderator)?$/;

  if (userProfileRegex.test(path)) {
    return "User Profile | Senior Junior Connect";
  } else if (postRegex.test(path)) {
    return "Post | Senior Junior Connect";
  } else if (communityRegex.test(path)) {
    return "Community | Senior Junior Connect";
  }

  return "Senior Junior Connect";
};
