const ImageKit = require('@imagekit/nodejs');

const imagekit = new ImageKit({
    publicKey: "public_wrqurnjDrF2DFcKcVEvCZ4pa9u4=",
    privateKey: process.env.PRIVATE_KEY,
    urlEndpoint: "https://ik.imagekit.io/rzirjsrqo"
});


module.exports = imagekit;
async function uploadfile(buffer){
    const result = await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName :"image.jpg"
    })
    return result;
}

module.exports =uploadfile;