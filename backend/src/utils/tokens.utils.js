import jsonwebtoken from "jsonwebtoken";

export const generateAccessToken = (_id) => {
  const accessToken = jsonwebtoken.sign({ _id }, process.env.ACCESS_SECRET, {
    expiresIn: "15min",
  });

  return accessToken;
};

export const generateRefreshToken = (_id) => {
  const refreshToken = jsonwebtoken.sign({ _id }, process.env.REFRESH_SECRET, {
    expiresIn: "10d",
  });
  return refreshToken;
};
