import mongoose from "mongoose";

const regionSchema = new mongoose.Schema({
    name: { type: mongoose.SchemaTypes.String, requried: true }

});

const region = mongoose.model('Region', regionSchema);

export default region