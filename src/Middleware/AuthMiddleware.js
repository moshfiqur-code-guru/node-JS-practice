const isAuthenticated = (req, res, next) => {
    const authenticatedStatus = true;
    if (!authenticatedStatus) {
        return res.status(401).json({ message: "unauthorized" });
    }
    next();
};

export default isAuthenticated;
