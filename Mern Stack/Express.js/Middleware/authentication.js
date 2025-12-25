const isauthenticated = (req, res, next) => {
  const islogin = false;
  if (islogin) {
    next();
  } else {
    res.json({ message: "Unauthorized" });
  }
};
module.exports = isauthenticated;
