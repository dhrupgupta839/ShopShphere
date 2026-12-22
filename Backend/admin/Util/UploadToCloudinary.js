const cloudinary = require("../../config/cloudinary");

const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(
            {
                folder: "ShopSphere/products",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result.secure_url);
                }
            }
        ).end(buffer);

    });
};

module.exports = uploadToCloudinary;
