export const validateNumericId = (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        res.status(400).json({ message: "Pet ID must be string" });
    }
    else {
        next();
    }
};
export const pleaseAuth = (req, res, next) => {
    const { password } = req.query;
    if (password === "please") {
        next();
    }
    else {
        res.status(401).json({ message: "Unauthorized error" });
    }
};
