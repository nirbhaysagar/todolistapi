const asynchandler = (fn) => (req, res, next) => {
    //executes the controllers and if it rejetts and throws and error to express error handler
    Promise.resolve(fn(req, res, next)).catch(next);
}

module.exports = asynchandler;