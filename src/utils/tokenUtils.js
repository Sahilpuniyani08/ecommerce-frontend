
export const saveToken = (token) => {
  console.log("in token utils",token)
  try {
    localStorage.setItem("token", token);
  } catch (error) {
    console.error("Failed to save token:", error);
  }
};


export const getToken = () => {
  try {
    return localStorage.getItem("token");
  } catch (error) {
    console.error("Failed to get token:", error);
    return null;
  }
};


export const removeToken = () => {
  try {
    localStorage.removeItem("token");
  } catch (error) {
    console.error("Failed to remove token:", error);
  }
};
